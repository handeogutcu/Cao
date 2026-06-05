import { Image, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { EventTypeBadge, SecondaryButton, TicketStatusBadge } from '@/components';
import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import type { MockEvent, MockTicket } from '@/types/models';
import { formatDateTime } from '@/utils/formatEvent';
import { hasQrReadyIndicator } from '@/utils/ticketDisplay';

type TicketCardProps = {
  ticket: MockTicket;
  event: MockEvent | undefined;
  onPress: () => void;
  style?: ViewStyle;
};

export function TicketCard({ ticket, event, onPress, style }: TicketCardProps) {
  const title = event?.title ?? copy.tickets.fallbackEventTitle;
  const schedule =
    event != null ? formatDateTime(event.date, event.startTime, event.endTime) : '';
  const showQrReady = hasQrReadyIndicator(ticket);

  return (
    <View style={[styles.card, style]}>
      {event?.coverImage ? (
        <Image source={{ uri: event.coverImage }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.imageFallback]} />
      )}

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text numberOfLines={2} style={styles.title}>
            {title}
          </Text>
          <TicketStatusBadge status={ticket.status} />
        </View>

        {schedule ? <Text style={styles.meta}>{schedule}</Text> : null}
        {event?.city ? <Text style={styles.meta}>{event.city}</Text> : null}

        <View style={styles.badgesRow}>
          {event ? <EventTypeBadge eventType={event.eventType} /> : null}
          {showQrReady ? (
            <View style={styles.qrReady}>
              <Text style={styles.qrReadyText}>{copy.tickets.card.qrReady}</Text>
            </View>
          ) : null}
        </View>

        <SecondaryButton
          label={copy.tickets.card.viewTicket}
          onPress={onPress}
          style={styles.cta}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.layout.infoCardRadius,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  image: {
    width: '100%',
    height: theme.layout.ticketCoverHeight,
  },
  imageFallback: {
    backgroundColor: theme.colors.surface,
  },
  body: {
    padding: theme.layout.cardPadding,
    gap: theme.spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  title: {
    ...theme.textStyles.bodyStrong,
    flex: 1,
  },
  meta: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  qrReady: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.accentMuted,
  },
  qrReadyText: {
    ...theme.textStyles.caption,
    color: theme.colors.accentSoft,
    fontWeight: theme.typography.weights.semibold,
  },
  cta: {
    marginTop: theme.spacing.md,
  },
});
