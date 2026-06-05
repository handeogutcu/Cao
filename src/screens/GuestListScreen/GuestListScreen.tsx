import { Alert, Image, Share, StyleSheet, Text, View } from 'react-native';
import { format, parseISO } from 'date-fns';

import {
  ContentColumn,
  EmptyState,
  GuestListItem,
  HostGuestRowActions,
  LoadingState,
  PrimaryButton,
  ProfileSection,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
  SegmentedControl,
} from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { theme } from '@/constants/theme';
import { getEventById } from '@/data/mockEvents';
import { mockTickets } from '@/data/mockTickets';
import { useEventInviteCode } from '@/hooks/useEventInviteCode';
import { useGuestList } from '@/hooks/useGuestList';
import { useAuthStore } from '@/store/authStore';
import { EventType, GuestRsvpStatus } from '@/types/enums';
import type { MockGuestRsvp } from '@/types/models';
import type { GuestListScreenProps } from '@/types/navigation';
import { isEventHostOrCoHost } from '@/utils/eventDiscovery';

const TAB_OPTIONS = [
  { id: GuestRsvpStatus.Pending, label: copy.profile.guestList.tabs.pending },
  { id: GuestRsvpStatus.Approved, label: copy.profile.guestList.tabs.approved },
  { id: GuestRsvpStatus.Rejected, label: copy.profile.guestList.tabs.rejected },
  { id: GuestRsvpStatus.CheckedIn, label: copy.profile.guestList.tabs.checkedIn },
] as const;

export function GuestListScreen({ route, navigation }: GuestListScreenProps) {
  const { eventId } = route.params;
  const event = getEventById(eventId);
  const currentUserId = useAuthStore((state) => state.user?.id);
  const isInviteOnlyHost =
    Boolean(event) &&
    event!.eventType === EventType.InviteOnly &&
    isEventHostOrCoHost(event!, currentUserId);
  const {
    inviteCode,
    inviteLink,
    isLoading: isInviteLoading,
    isGenerating,
    error: inviteCodeError,
    regenerateInviteCode,
  } = useEventInviteCode(eventId, isInviteOnlyHost);
  const {
    guests,
    activeTab,
    setActiveTab,
    isLoading,
    error,
    isActionLoading,
    approve,
    reject,
    checkIn,
    restore,
    blacklist,
  } = useGuestList(eventId);

  const showSuccess = (message: string) => {
    Alert.alert(copy.brand.name, message);
  };

  const showPlaceholder = (title: string, message: string) => {
    Alert.alert(title, message);
  };

  const confirmAction = (
    title: string,
    message: string,
    confirmLabel: string,
    onConfirm: () => void,
  ) => {
    Alert.alert(title, message, [
      { text: copy.common.back, style: 'cancel' },
      { text: confirmLabel, onPress: onConfirm },
    ]);
  };

  const handleApprove = (rsvp: MockGuestRsvp) => {
    confirmAction(
      copy.profile.guestList.actions.approveTitle,
      formatCopy(copy.profile.guestList.actions.approveMessage, { name: rsvp.guest.displayName }),
      copy.common.approve,
      () => {
        void approve(rsvp.id).then((result) => {
          if (result.success) {
            showSuccess(copy.profile.guestList.actions.approveSuccess);
          }
        });
      },
    );
  };

  const handleReject = (rsvp: MockGuestRsvp) => {
    confirmAction(
      copy.profile.guestList.actions.rejectTitle,
      formatCopy(copy.profile.guestList.actions.rejectMessage, { name: rsvp.guest.displayName }),
      copy.common.reject,
      () => {
        void reject(rsvp.id).then((result) => {
          if (result.success) {
            showSuccess(copy.profile.guestList.actions.rejectSuccess);
          }
        });
      },
    );
  };

  const handleCheckIn = (rsvp: MockGuestRsvp) => {
    confirmAction(
      copy.profile.guestList.actions.checkInTitle,
      copy.profile.guestList.actions.checkInMessage,
      copy.profile.guestList.actions.markCheckedIn,
      () => {
        void checkIn(rsvp.id).then((result) => {
          if (result.success) {
            showSuccess(copy.profile.guestList.actions.checkInSuccess);
          }
        });
      },
    );
  };

  const handleRemove = () => {
    showPlaceholder(
      copy.profile.guestList.actions.removeTitle,
      copy.profile.guestList.actions.removeMessage,
    );
  };

  const handleRestore = (rsvp: MockGuestRsvp) => {
    confirmAction(
      copy.profile.guestList.actions.restoreTitle,
      formatCopy(copy.profile.guestList.actions.restoreMessage, { name: rsvp.guest.displayName }),
      copy.profile.guestList.actions.restore,
      () => {
        void restore(rsvp.id).then((result) => {
          if (result.success) {
            showSuccess(copy.profile.guestList.actions.restoreSuccess);
          }
        });
      },
    );
  };

  const handleViewTicket = (rsvp: MockGuestRsvp) => {
    const ticket = mockTickets.find(
      (entry) => entry.guestId === rsvp.guest.id && entry.eventId === eventId,
    );

    if (!ticket) {
      showPlaceholder(
        copy.profile.guestList.actions.viewTicketTitle,
        copy.profile.guestList.actions.viewTicketMessage,
      );
      return;
    }

    navigation.getParent()?.navigate(ROUTES.ProfileTab, {
      screen: ROUTES.TicketDetail,
      params: { ticketId: ticket.id },
    });
  };

  const handleGuestProfile = (rsvp: MockGuestRsvp) => {
    Alert.alert(rsvp.guest.displayName, copy.navigation.guestProfilePlaceholder);
  };

  const handleBlacklist = (rsvp: MockGuestRsvp) => {
    Alert.alert(
      copy.profile.guestList.actions.blacklistTitle,
      copy.profile.guestList.actions.blacklistMessage,
      [
        { text: copy.common.back, style: 'cancel' },
        {
          text: copy.profile.guestList.actions.blacklist,
          style: 'destructive',
          onPress: () => {
            void blacklist(rsvp.guest.id, 'mock-blacklist').then((result) => {
              if (result.success) {
                showSuccess(copy.profile.guestList.actions.blacklistSuccess);
              }
            });
          },
        },
      ],
    );
  };

  const handleShareInviteLink = async () => {
    if (!inviteLink || !event) {
      return;
    }

    await Share.share({
      message: formatCopy(copy.eventDetail.shareMessage, {
        eventTitle: event.title,
        brandName: copy.brand.name,
        url: inviteLink,
      }),
      title: event.title,
    });
  };

  const handleCopyInviteCode = () => {
    if (!inviteCode) {
      return;
    }

    Alert.alert(copy.eventDetail.inviteCode.copyCode, inviteCode);
  };

  const handleRegenerateInviteCode = () => {
    void regenerateInviteCode().then((result) => {
      if (result.success) {
        showSuccess(copy.eventDetail.inviteCode.regenerateSuccess);
      } else if (result.error) {
        Alert.alert(copy.brand.name, result.error);
      }
    });
  };

  const renderActions = (rsvp: MockGuestRsvp) => {
    switch (activeTab) {
      case GuestRsvpStatus.Pending:
        return (
          <HostGuestRowActions
            guestName={rsvp.guest.displayName}
            loading={isActionLoading}
            status="pending"
            onApprove={() => handleApprove(rsvp)}
            onReject={() => handleReject(rsvp)}
          />
        );
      case GuestRsvpStatus.Approved:
        return (
          <HostGuestRowActions
            guestName={rsvp.guest.displayName}
            loading={isActionLoading}
            status="approved"
            onBlacklist={() => handleBlacklist(rsvp)}
            onCheckIn={() => handleCheckIn(rsvp)}
            onRemove={handleRemove}
          />
        );
      case GuestRsvpStatus.Rejected:
        return (
          <HostGuestRowActions
            guestName={rsvp.guest.displayName}
            loading={isActionLoading}
            status="rejected"
            onBlacklist={() => handleBlacklist(rsvp)}
            onRestore={() => handleRestore(rsvp)}
          />
        );
      case GuestRsvpStatus.CheckedIn:
        return (
          <HostGuestRowActions
            guestName={rsvp.guest.displayName}
            status="checkedIn"
            onBlacklist={() => handleBlacklist(rsvp)}
            onViewTicket={() => handleViewTicket(rsvp)}
          />
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <ScreenContainer padded={false}>
        <ScreenHeader title={copy.profile.guestList.title} onBack={() => navigation.goBack()} />
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <LoadingState message={copy.common.loading} />
        </ContentColumn>
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer scrollable padded={false}>
        <ScreenHeader title={copy.profile.guestList.title} onBack={() => navigation.goBack()} />
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <EmptyState title={copy.profile.guestList.title} description={error} />
        </ContentColumn>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable padded={false}>
      <ScreenHeader title={copy.profile.guestList.title} onBack={() => navigation.goBack()} />
      <ContentColumn style={screenLayoutStyles.contentColumn}>
      {event ? (
        <View style={styles.hero}>
          <Image source={{ uri: event.coverImage }} style={styles.heroImage} />
          <View style={styles.heroCopy}>
            <Text numberOfLines={2} style={styles.heroTitle}>
              {event.title}
            </Text>
            <Text numberOfLines={1} style={styles.heroMeta}>
              {format(parseISO(event.date), 'EEE, MMM d')} · {event.city}
            </Text>
          </View>
        </View>
      ) : null}

      {isInviteOnlyHost ? (
        <ProfileSection title={copy.invite.title}>
          {inviteCodeError ? <Text style={styles.inviteError}>{inviteCodeError}</Text> : null}
          <Text style={styles.inviteLabel}>{copy.eventDetail.inviteCode.codeLabel}</Text>
          <Text style={styles.inviteValue}>
            {isInviteLoading ? copy.common.loading : (inviteCode ?? '—')}
          </Text>
          {inviteLink ? (
            <>
              <Text style={styles.inviteLabel}>{copy.eventDetail.inviteCode.linkLabel}</Text>
              <Text numberOfLines={2} style={styles.inviteLink}>
                {inviteLink}
              </Text>
            </>
          ) : null}
          <View style={styles.inviteActions}>
            <SecondaryButton
              label={copy.eventDetail.inviteCode.copyCode}
              onPress={handleCopyInviteCode}
            />
            <SecondaryButton
              label={copy.eventDetail.inviteCode.shareLink}
              onPress={() => {
                void handleShareInviteLink();
              }}
            />
            <PrimaryButton
              label={copy.eventDetail.inviteCode.regenerate}
              loading={isGenerating}
              onPress={handleRegenerateInviteCode}
            />
          </View>
        </ProfileSection>
      ) : null}

      <SegmentedControl
        options={TAB_OPTIONS}
        value={activeTab}
        onChange={setActiveTab}
        style={styles.tabs}
      />

      {guests.length === 0 ? (
        <EmptyState
          compact
          title={copy.emptyStates.noPendingGuests.title}
          description={copy.emptyStates.noPendingGuests.description}
        />
      ) : (
        guests.map((rsvp) => (
          <View key={rsvp.id} style={styles.card}>
            <GuestListItem rsvp={rsvp} onPress={() => handleGuestProfile(rsvp)} />
            <View style={styles.compactActions}>{renderActions(rsvp)}</View>
          </View>
        ))
      )}
      </ContentColumn>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginBottom: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceElevated,
  },
  heroImage: {
    width: '100%',
    height: 132,
  },
  heroCopy: {
    gap: theme.spacing.xs,
    padding: theme.spacing.lg,
  },
  heroTitle: {
    ...theme.textStyles.titleL,
    fontSize: theme.typography.sizes.lg,
  },
  heroMeta: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  inviteLabel: {
    ...theme.textStyles.label,
    marginBottom: theme.spacing.xs,
  },
  inviteValue: {
    ...theme.textStyles.titleL,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
  },
  inviteLink: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  inviteError: {
    ...theme.textStyles.caption,
    color: theme.colors.error,
    marginBottom: theme.spacing.sm,
  },
  inviteActions: {
    gap: theme.spacing.sm,
  },
  tabs: {
    marginBottom: theme.spacing.md,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.layout.cardStackGap,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  compactActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    flexShrink: 0,
    justifyContent: 'flex-end',
  },
});
