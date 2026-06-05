import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { screenHeaderLayout } from '@/constants/screenLayout';
import { theme } from '@/constants/theme';

import { BrandWordmark } from './BrandWordmark';

type FeedHeaderProps = {
  selectedCity?: string;
  onCityPress?: () => void;
  onNotificationsPress?: () => void;
  onSearchPress?: () => void;
  style?: ViewStyle;
};

const ICON_SIZE = theme.layout.iconSize.md;

export function FeedHeader({
  selectedCity,
  onCityPress,
  onNotificationsPress,
  onSearchPress,
  style,
}: FeedHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <BrandWordmark size="sm" style={styles.wordmark} />

      {selectedCity && onCityPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.homeFeed.accessibility.chooseCity}
          onPress={onCityPress}
          style={({ pressed }) => [styles.cityPill, pressed && styles.pressed]}
        >
          <Text style={styles.cityText} numberOfLines={1}>
            {selectedCity}
          </Text>
          <Ionicons color={theme.colors.textMuted} name="chevron-down" size={16} />
        </Pressable>
      ) : null}

      <View style={styles.spacer} />

      {onSearchPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.homeFeed.accessibility.openSearch}
          onPress={onSearchPress}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Ionicons color={theme.colors.textPrimary} name="search-outline" size={ICON_SIZE} />
        </Pressable>
      ) : null}

      {onNotificationsPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.homeFeed.accessibility.openNotifications}
          onPress={onNotificationsPress}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Ionicons color={theme.colors.textPrimary} name="notifications-outline" size={ICON_SIZE} />
        </Pressable>
      ) : null}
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
  },
  wordmark: {
    flexShrink: 0,
  },
  cityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    minWidth: 0,
    height: theme.layout.buttonSecondaryHeight,
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.xs,
  },
  cityText: {
    ...theme.textStyles.bodyStrong,
    flexShrink: 1,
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
