import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';
import { formatEventCardHost, formatEventCardLocationTime } from '@/utils/formatEvent';

type MapEventPreviewCardProps = {
  event: MockEvent;
  onPress?: () => void;
  style?: ViewStyle;
};

export function MapEventPreviewCard({ event, onPress, style }: MapEventPreviewCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && onPress && styles.pressed, style]}
    >
      <Image source={{ uri: event.coverImage }} style={styles.image} />
      <View style={styles.body}>
        <Text numberOfLines={1} style={styles.title}>
          {event.title}
        </Text>
        <Text numberOfLines={2} style={styles.meta}>
          {formatEventCardLocationTime(event)}
        </Text>
        <Text numberOfLines={1} style={styles.host}>
          {formatEventCardHost(event)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surfaceGlass,
    borderRadius: theme.layout.eventCardRadius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  image: {
    width: theme.layout.smallCardImageSize,
    height: theme.layout.smallCardImageSize,
    borderRadius: theme.borderRadius.lg,
  },
  body: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  title: {
    ...theme.textStyles.sectionHeader,
  },
  meta: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  host: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
});
