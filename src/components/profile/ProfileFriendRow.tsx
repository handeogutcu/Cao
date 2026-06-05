import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import type { MockUser } from '@/types/models';
import { formatUsername } from '@/utils/username';

type ProfileFriendRowProps = {
  friend: MockUser;
  onPress?: () => void;
  onMorePress?: () => void;
};

export function ProfileFriendRow({ friend, onPress, onMorePress }: ProfileFriendRowProps) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        disabled={!onPress}
        onPress={onPress}
        style={({ pressed }) => [styles.mainPressable, pressed && onPress && styles.pressed]}
      >
        <Image source={{ uri: friend.avatarUrl }} style={styles.avatar} />
        <View style={styles.textBlock}>
          <Text numberOfLines={1} style={styles.name}>
            {friend.displayName}
          </Text>
          <Text numberOfLines={1} style={styles.username}>
            {formatUsername(friend)}
          </Text>
        </View>
      </Pressable>

      {onMorePress ? (
        <Pressable
          accessibilityLabel={copy.profile.following.moreActions}
          accessibilityRole="button"
          hitSlop={8}
          onPress={onMorePress}
          style={({ pressed }) => [styles.moreButton, pressed && styles.pressed]}
        >
          <Ionicons color={premiumColors.textMuted} name="ellipsis-horizontal" size={20} />
        </Pressable>
      ) : null}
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
  mainPressable: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: premiumLayout.rowGap,
    minWidth: 0,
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
  moreButton: {
    width: premiumLayout.iconButton,
    height: premiumLayout.iconButton,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  pressed: {
    opacity: 0.88,
  },
});
