import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import type { MockUser } from '@/types/models';
import { formatUsername } from '@/utils/username';

type ProfileBlockedUserRowProps = {
  user: MockUser;
  onUnblock: () => void;
};

export function ProfileBlockedUserRow({ user, onUnblock }: ProfileBlockedUserRowProps) {
  return (
    <View style={styles.row}>
      <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
      <View style={styles.textBlock}>
        <Text numberOfLines={1} style={styles.name}>
          {user.displayName}
        </Text>
        <Text numberOfLines={1} style={styles.username}>
          {formatUsername(user)}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={onUnblock}
        style={({ pressed }) => [styles.unblockButton, pressed && styles.pressed]}
      >
        <Text style={styles.unblockLabel}>{copy.profile.following.unblock}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: premiumLayout.rowGap,
    paddingVertical: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: premiumColors.surfaceElevated,
  },
  textBlock: {
    flex: 1,
    gap: 4,
    minWidth: 0,
  },
  name: {
    ...premiumTypography.cardTitle,
    fontSize: 16,
  },
  username: {
    ...premiumTypography.body,
    fontSize: 14,
    color: premiumColors.textMuted,
  },
  unblockButton: {
    minHeight: premiumLayout.pillHeight - 8,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: premiumLayout.pillRadius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderGlass,
    backgroundColor: premiumColors.surfaceGlass,
    flexShrink: 0,
  },
  unblockLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: premiumColors.textPrimary,
  },
  pressed: {
    opacity: 0.88,
  },
});
