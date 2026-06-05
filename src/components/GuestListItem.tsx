import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import type { MockGuestRsvp } from '@/types/models';
import { formatUsername } from '@/utils/username';

const AVATAR_SIZE = 40;

type GuestListItemProps = {
  rsvp: MockGuestRsvp;
  onPress?: () => void;
  style?: ViewStyle;
};

export function GuestListItem({ rsvp, onPress, style }: GuestListItemProps) {
  const { guest, guestTier } = rsvp;

  const body = (
    <>
      <Image source={{ uri: guest.avatarUrl }} style={styles.avatar} />
      <View style={styles.body}>
        <View style={styles.nameRow}>
          <Text numberOfLines={1} style={styles.name}>
            {guest.displayName}
          </Text>
          {guestTier === 'vip' ? (
            <Text style={styles.vipBadge}>{copy.profile.guestList.vipLabel}</Text>
          ) : null}
        </View>
        <Text numberOfLines={1} style={styles.username}>
          {formatUsername(guest)}
        </Text>
      </View>
    </>
  );

  if (!onPress) {
    return <View style={[styles.item, style]}>{body}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.item, pressed && styles.pressed, style]}
    >
      {body}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    minWidth: 0,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: theme.borderRadius.full,
  },
  body: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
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
    flexShrink: 1,
  },
  username: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
});
