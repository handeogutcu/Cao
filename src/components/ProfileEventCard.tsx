import { Image, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { uiConfig } from '@/config/uiConfig';
import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';
import { formatEventCardHost, formatEventCardLocationTime } from '@/utils/formatEvent';

type ProfileEventCardProps = {
  event: MockEvent;
  onPress?: () => void;
  style?: ViewStyle;
};

export function ProfileEventCard({ event, onPress, style }: ProfileEventCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && onPress && styles.pressed, style]}
    >
      <Image source={{ uri: event.coverImage }} style={styles.image} />
      <Text numberOfLines={2} style={styles.title}>
        {event.title}
      </Text>
      <Text numberOfLines={2} style={styles.meta}>
        {formatEventCardLocationTime(event)}
      </Text>
      <Text numberOfLines={1} style={styles.host}>
        {formatEventCardHost(event)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: uiConfig.card.small.width,
    gap: theme.spacing.sm,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  image: {
    width: '100%',
    height: uiConfig.card.small.imageHeight,
    borderRadius: uiConfig.eventCardBorderRadius,
    backgroundColor: theme.colors.surfaceElevated,
  },
  title: {
    ...theme.textStyles.bodyStrong,
    fontSize: theme.typography.sizes.sm,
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
