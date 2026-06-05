import { Image, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { uiConfig } from '@/config/uiConfig';
import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';
import { formatEventCardHost, formatEventCardLocationTime } from '@/utils/formatEvent';

type SmallEventCardProps = {
  event: MockEvent;
  onPress?: () => void;
  imageHeight?: number;
  borderRadius?: number;
  style?: ViewStyle;
};

/** Small compact card — near you / profile rows */
export function SmallEventCard({
  event,
  onPress,
  imageHeight,
  borderRadius,
  style,
}: SmallEventCardProps) {
  const resolvedImageHeight = imageHeight ?? uiConfig.card.small.imageHeight;
  const resolvedRadius = borderRadius ?? uiConfig.eventCardBorderRadius;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderRadius: resolvedRadius },
        pressed && onPress && styles.pressed,
        style,
      ]}
    >
      <Image
        source={{ uri: event.coverImage }}
        style={[styles.image, { height: resolvedImageHeight, borderRadius: resolvedRadius }]}
      />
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
    gap: theme.spacing.sm,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  image: {
    width: '100%',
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
