import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors } from '@/constants/premiumTheme';
import { headerContentInset, screenHeaderLayout } from '@/constants/screenLayout';
import { theme } from '@/constants/theme';

type ProfileActionBarProps = {
  onMorePress: () => void;
  onSearchPress: () => void;
  onNotificationsPress: () => void;
};

const ICON_SIZE = theme.layout.iconSize.md;

export function ProfileActionBar({
  onMorePress,
  onSearchPress,
  onNotificationsPress,
}: ProfileActionBarProps) {
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityLabel={copy.profile.actions.more}
        accessibilityRole="button"
        onPress={onMorePress}
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
      >
        <Ionicons color={premiumColors.textPrimary} name="ellipsis-vertical" size={ICON_SIZE} />
      </Pressable>

      <View style={styles.spacer} />

      <Pressable
        accessibilityLabel={copy.homeFeed.accessibility.openSearch}
        accessibilityRole="button"
        onPress={onSearchPress}
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
      >
        <Ionicons color={premiumColors.textPrimary} name="search-outline" size={ICON_SIZE} />
      </Pressable>

      <Pressable
        accessibilityLabel={copy.profile.actions.notifications}
        accessibilityRole="button"
        onPress={onNotificationsPress}
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
      >
        <Ionicons color={premiumColors.textPrimary} name="notifications-outline" size={ICON_SIZE} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: theme.layout.minTouchTarget,
    ...screenHeaderLayout,
    gap: theme.spacing.sm,
    marginBottom: headerContentInset,
  },
  spacer: {
    flex: 1,
  },
  iconButton: {
    width: theme.layout.minTouchTarget,
    height: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
