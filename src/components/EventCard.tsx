import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { uiConfig } from '@/config/uiConfig';
import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';
import { formatEventCardHost, formatEventCardLocationTime } from '@/utils/formatEvent';

import { SaveEventButton } from './SaveEventButton';

type EventCardProps = {
  event: MockEvent;
  onPress?: () => void;
  style?: ViewStyle;
};

/** Medium card — category / secondary rows */
export function EventCard({ event, onPress, style }: EventCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && onPress && styles.pressed, style]}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: event.coverImage }} style={styles.image} />
        <SaveEventButton
          eventId={event.id}
          eventTitle={event.title}
          style={styles.saveButton}
        />
      </View>

      <View style={styles.body}>
        <Text numberOfLines={2} style={styles.title}>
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
    backgroundColor: theme.colors.surface,
    borderRadius: uiConfig.eventCardBorderRadius,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  imageWrap: {
    aspectRatio: uiConfig.card.medium.aspectRatio,
    width: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  saveButton: {
    position: 'absolute',
    top: theme.spacing.sm,
    right: theme.spacing.sm,
  },
  body: {
    padding: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  title: {
    ...theme.textStyles.bodyStrong,
    fontSize: theme.typography.sizes.md,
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
