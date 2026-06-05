import { Alert, Image, ScrollView, Share, StyleSheet, Text, View } from 'react-native';

import {
  LoadingState,
  QRCodeDisplay,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
  TextButton,
  TicketStatusBadge,
} from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { borderRadius, colors, layout, spacing, textStyles } from '@/constants/theme';
import { useTicketDetail } from '@/hooks/useTicketDetail';
import { TicketStatus } from '@/types/enums';
import type { TicketDetailScreenProps } from '@/types/navigation';
import { formatDateTime } from '@/utils/formatEvent';
import {
  getApprovalStatusLabel,
  getLocationStatusLabel,
  getScanStatusLabel,
  getTicketQrDisplayState,
  getTicketQrMessage,
  isQrVisible,
} from '@/utils/ticketDisplay';

const TICKET_STATUS_LABELS: Record<TicketStatus, string> = {
  [TicketStatus.Pending]: copy.tickets.status.pending,
  [TicketStatus.Approved]: copy.tickets.status.approved,
  [TicketStatus.Rejected]: copy.tickets.status.rejected,
  [TicketStatus.CheckedIn]: copy.tickets.status.checkedIn,
  [TicketStatus.Expired]: copy.tickets.status.expired,
  [TicketStatus.Cancelled]: copy.tickets.status.cancelled,
};

export function TicketDetailScreen({ route, navigation }: TicketDetailScreenProps) {
  const { ticketId } = route.params;
  const { ticket, event, addressVisible, isLoading, isRefreshingQr, openMaps, refreshQr } =
    useTicketDetail(ticketId);

  if (isLoading) {
    return (
      <ScreenContainer>
        <LoadingState message={copy.tickets.loading} />
      </ScreenContainer>
    );
  }

  if (!ticket || !event) {
    return (
      <ScreenContainer scrollable>
        <ScreenHeader onBack={() => navigation.goBack()} />
        <Text style={textStyles.titleL}>{copy.tickets.detail.notFound}</Text>
        <TextButton label={copy.common.goBack} onPress={() => navigation.goBack()} />
      </ScreenContainer>
    );
  }

  const qrState = getTicketQrDisplayState(ticket);
  const showQr = isQrVisible(ticket);
  const qrMessage = getTicketQrMessage(qrState);
  const schedule = formatDateTime(event.date, event.startTime, event.endTime);

  const shareInvite = async () => {
    await Share.share({
      message: formatCopy(copy.eventDetail.shareMessage, {
        eventTitle: event.title,
        brandName: copy.brand.name,
        url: `${copy.helpers.inviteUrl}/${event.id}`,
      }),
      title: event.title,
    });
  };

  const openInviteScreen = () => {
    navigation.getParent()?.navigate(ROUTES.ProfileTab, {
      screen: ROUTES.Invite,
      params: { eventId: event.id },
    });
  };

  const handleOpenMaps = async () => {
    const result = await openMaps();
    if (!result.success) {
      Alert.alert(copy.brand.name, result.error ?? copy.navigation.openMapsPlaceholder);
    }
  };

  const handleRefreshQr = async () => {
    const result = await refreshQr();
    if (!result.success) {
      Alert.alert(copy.brand.name, result.error ?? 'Something went wrong.');
      return;
    }

    Alert.alert(copy.brand.name, copy.navigation.refreshQrSuccess);
  };

  return (
    <ScreenContainer padded={false}>
      <ScreenHeader onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: event.coverImage }} style={styles.cover} />

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={textStyles.titleXL}>{event.title}</Text>
            <TicketStatusBadge status={ticket.status} />
          </View>

          <Text style={styles.meta}>{schedule}</Text>
          <Text style={styles.meta}>{event.city}</Text>

          <View style={styles.infoGrid}>
            <InfoRow label={copy.tickets.detail.locationStatusLabel} value={getLocationStatusLabel(event, addressVisible)} />
            <InfoRow label={copy.tickets.detail.approvalStatusLabel} value={getApprovalStatusLabel(ticket)} />
            <InfoRow
              label={copy.tickets.detail.ticketStatusLabel}
              value={TICKET_STATUS_LABELS[ticket.status]}
            />
          </View>

          {showQr ? (
            <View style={styles.qrSection}>
              <Text style={styles.qrInstruction}>{copy.tickets.detail.showQrAtEntrance}</Text>
              <QRCodeDisplay
                refreshIntervalSeconds={event.qrRefreshIntervalSeconds}
                value={JSON.stringify({
                  ticketId: ticket.id,
                  qrToken: ticket.qrToken,
                  expiresAt: ticket.qrTokenExpiresAt,
                })}
              />
              <Text style={styles.scanStatus}>{getScanStatusLabel(ticket)}</Text>
              <Text style={styles.audit}>
                {formatCopy(copy.tickets.detail.scans, {
                  scanCount: ticket.scanCount,
                  maxScanCount: ticket.maxScanCount,
                })}
              </Text>
            </View>
          ) : (
            <View style={styles.qrDisabled}>
              <Text style={styles.qrDisabledText}>{qrMessage}</Text>
            </View>
          )}

          <View style={styles.actions}>
            <SecondaryButton
              label={copy.tickets.detail.addAppleWallet}
              onPress={() => navigation.navigate(ROUTES.WalletPlaceholder, { ticketId })}
            />
            <SecondaryButton
              label={copy.tickets.detail.addGoogleWallet}
              onPress={() => navigation.navigate(ROUTES.WalletPlaceholder, { ticketId })}
            />
            <SecondaryButton label={copy.tickets.detail.shareInvite} onPress={() => void shareInvite()} />
            <SecondaryButton label={copy.common.shareInvite} onPress={openInviteScreen} />
            <SecondaryButton label={copy.tickets.detail.openInMaps} onPress={() => void handleOpenMaps()} />
            <SecondaryButton
              label={copy.tickets.detail.refreshQr}
              loading={isRefreshingQr}
              onPress={() => void handleRefreshQr()}
            />
          </View>

          <View style={styles.security}>
            <Text style={styles.securityTitle}>{copy.tickets.detail.securityTitle}</Text>
            <Text style={styles.securityLine}>
              {copy.tickets.detail.qrToken}: {ticket.qrToken}
            </Text>
            <Text style={styles.securityLine}>
              {copy.tickets.detail.qrExpires}: {new Date(ticket.qrTokenExpiresAt).toLocaleString()}
            </Text>
            <Text style={styles.securityLine}>
              {copy.tickets.detail.scans}: {ticket.scanCount}/{ticket.maxScanCount}
            </Text>
            {ticket.checkedInAt ? (
              <Text style={styles.securityLine}>
                {copy.tickets.detail.scanCheckedIn}: {new Date(ticket.checkedInAt).toLocaleString()}
              </Text>
            ) : null}
            {ticket.scannedByHostId ? (
              <Text style={styles.securityLine}>Host: {ticket.scannedByHostId}</Text>
            ) : null}
            <Text style={styles.securityLine}>
              {copy.tickets.detail.reEntryAllowed}: {event.reEntryAllowed ? 'Yes' : 'No'}
            </Text>
            {ticket.reEntryToken ? (
              <Text style={styles.securityLine}>
                {copy.tickets.detail.reEntryToken}: {ticket.reEntryToken}
              </Text>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: spacing.xl,
  },
  cover: {
    width: '100%',
    height: layout.detailCoverHeight,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  meta: {
    ...textStyles.body,
    color: colors.textSecondary,
  },
  infoGrid: {
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  infoRow: {
    gap: spacing.xs,
  },
  infoLabel: {
    ...textStyles.label,
  },
  infoValue: {
    ...textStyles.bodyStrong,
  },
  qrSection: {
    alignItems: 'center',
    gap: spacing.md,
  },
  qrInstruction: {
    ...textStyles.bodyStrong,
    textAlign: 'center',
  },
  scanStatus: {
    ...textStyles.body,
    color: colors.textSecondary,
  },
  audit: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  qrDisabled: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
  },
  qrDisabledText: {
    ...textStyles.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  actions: {
    gap: spacing.lg,
  },
  security: {
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  securityTitle: {
    ...textStyles.label,
    marginBottom: spacing.xs,
  },
  securityLine: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
});
