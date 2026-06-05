import { format, parseISO } from 'date-fns';
import { Image, StyleSheet, Text, View } from 'react-native';

import { SecondaryButton } from '@/components';
import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import type { MockGuestRsvp } from '@/types/models';
import { formatUsername } from '@/utils/username';

type HostDashboardGuestRowProps = {
  rsvp: MockGuestRsvp;
  eventTitle: string;
  eventDate: string;
  isFollowing: boolean;
  showFollowButton: boolean;
  onFollowPress: () => void;
};

export function HostDashboardGuestRow({
  rsvp,
  eventTitle,
  eventDate,
  isFollowing,
  showFollowButton,
  onFollowPress,
}: HostDashboardGuestRowProps) {
  const formattedDate = format(parseISO(eventDate), 'MMM d');
  const { guest } = rsvp;

  return (
    <View style={styles.card}>
      <Image source={{ uri: guest.avatarUrl }} style={styles.avatar} />
      <View style={styles.body}>
        <Text numberOfLines={1} style={styles.name}>
          {guest.displayName}
        </Text>
        <Text numberOfLines={2} style={styles.subtitle}>
          {formatUsername(guest)} · {eventTitle} · {formattedDate}
        </Text>
      </View>
      {showFollowButton ? (
        <SecondaryButton
          label={
            isFollowing ? copy.profile.following.followingLabel : copy.profile.following.follow
          }
          onPress={onFollowPress}
          style={styles.followButton}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surfaceGlass,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.full,
  },
  body: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },
  name: {
    ...theme.textStyles.bodyStrong,
  },
  subtitle: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  followButton: {
    flexShrink: 0,
    minWidth: 96,
  },
});
