import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import { GuestRsvpStatus } from '@/types/enums';
import type { MockGuestRsvp } from '@/types/models';
import { formatUsername } from '@/utils/username';

type GuestListItemProps = {
  rsvp: MockGuestRsvp;
  onPress?: () => void;
  style?: ViewStyle;
};

const STATUS_LABELS: Record<GuestRsvpStatus, string> = {
  [GuestRsvpStatus.Pending]: copy.tickets.status.pending,
  [GuestRsvpStatus.Approved]: copy.tickets.status.approved,
  [GuestRsvpStatus.Rejected]: copy.tickets.status.rejected,
  [GuestRsvpStatus.CheckedIn]: copy.tickets.status.checkedIn,
};

const RSVP_LABELS: Record<GuestRsvpStatus, string> = {
  [GuestRsvpStatus.Pending]: 'Requested',
  [GuestRsvpStatus.Approved]: 'Confirmed',
  [GuestRsvpStatus.Rejected]: 'Declined',
  [GuestRsvpStatus.CheckedIn]: 'Attended',
};

const STATUS_COLORS: Record<GuestRsvpStatus, string> = {
  [GuestRsvpStatus.Pending]: theme.colors.pending,
  [GuestRsvpStatus.Approved]: theme.colors.success,
  [GuestRsvpStatus.Rejected]: theme.colors.error,
  [GuestRsvpStatus.CheckedIn]: theme.colors.success,
};

export function GuestListItem({ rsvp, onPress, style }: GuestListItemProps) {
  const { guest, status, guestTier } = rsvp;
  const tierLabel =
    guestTier === 'vip' ? copy.profile.guestList.vipLabel : copy.profile.guestList.regularLabel;

  const content = (
    <>
      <Image source={{ uri: guest.avatarUrl }} style={styles.avatar} />
      <View style={styles.body}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{guest.displayName}</Text>
          <View style={styles.nameBadges}>
            {guestTier === 'vip' ? (
              <Text style={styles.vipBadge}>{copy.profile.guestList.vipLabel}</Text>
            ) : null}
            <View style={[styles.statusDot, { backgroundColor: STATUS_COLORS[status] }]} />
          </View>
        </View>
        <Text style={styles.username}>{formatUsername(guest)}</Text>
        <Text style={styles.meta}>
          ★ {guest.rating.toFixed(1)} · {tierLabel} · Trust {guest.trustScore}
        </Text>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>
            {copy.profile.guestList.rsvpStatus}:{' '}
            <Text style={styles.statusValue}>{RSVP_LABELS[status]}</Text>
          </Text>
          <Text style={styles.statusLabel}>
            {copy.profile.guestList.approvalStatus}:{' '}
            <Text style={styles.statusValue}>{STATUS_LABELS[status]}</Text>
          </Text>
        </View>
      </View>
      {onPress ? <Text style={styles.chevron}>›</Text> : null}
    </>
  );

  if (!onPress) {
    return <View style={[styles.item, style]}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.item, pressed && styles.pressed, style]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.border,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  avatar: {
    width: theme.spacing['2xl'] + theme.spacing.sm,
    height: theme.spacing['2xl'] + theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
  },
  body: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  nameBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  vipBadge: {
    ...theme.textStyles.caption,
    color: theme.colors.accentSoft,
    fontWeight: theme.typography.weights.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  name: {
    ...theme.textStyles.bodyStrong,
    flex: 1,
  },
  username: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  meta: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
    marginTop: theme.spacing.xs,
  },
  statusLabel: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  statusValue: {
    color: theme.colors.textSecondary,
    fontWeight: theme.typography.weights.semibold,
    textTransform: 'capitalize',
  },
  statusDot: {
    width: theme.spacing.sm,
    height: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
  },
  chevron: {
    ...theme.textStyles.subheading,
    color: theme.colors.textMuted,
    alignSelf: 'center',
  },
});
