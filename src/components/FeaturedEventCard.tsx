import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { uiConfig } from '@/config/uiConfig';
import { theme } from '@/constants/theme';
import { EventType } from '@/types/enums';
import type { MockEvent } from '@/types/models';
import { formatEventCardHost, formatEventCardLocationTime } from '@/utils/formatEvent';

import { EventTagRow } from './EventTagRow';
import { EventTypeBadge } from './EventTypeBadge';
import { SaveEventButton } from './SaveEventButton';

type FeaturedEventCardSize = 'large' | 'small';

type FeaturedEventCardProps = {
  event: MockEvent;
  onPress?: () => void;
  size?: FeaturedEventCardSize;
  style?: ViewStyle;
};

const CARD_MIN_HEIGHT_LARGE = uiConfig.card.large.height + 48;
const CARD_MIN_HEIGHT_SMALL = uiConfig.card.small.height + 32;

/** Hero card — large for Near You, small for category rows */
export function FeaturedEventCard({
  event,
  onPress,
  size = 'large',
  style,
}: FeaturedEventCardProps) {
  const isSmall = size === 'small';
  const cardMinHeight = isSmall ? CARD_MIN_HEIGHT_SMALL : CARD_MIN_HEIGHT_LARGE;
  const contentPadding = isSmall ? theme.spacing.sm : theme.spacing.md;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { minHeight: cardMinHeight },
        pressed && onPress && styles.pressed,
        style,
      ]}
    >
      <Image source={{ uri: event.coverImage }} style={styles.image} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.55)', theme.colors.background]}
        locations={[0.35, 0.72, 1]}
        style={styles.gradient}
      />

      <SaveEventButton
        eventId={event.id}
        eventTitle={event.title}
        style={{
          position: 'absolute',
          top: contentPadding,
          right: contentPadding,
        }}
      />

      {event.eventType === EventType.InviteOnly ? (
        <EventTypeBadge
          eventType={event.eventType}
          style={{
            position: 'absolute',
            top: contentPadding,
            left: contentPadding,
          }}
        />
      ) : null}

      <View
        style={[
          styles.content,
          {
            left: contentPadding,
            right: contentPadding,
            bottom: contentPadding,
          },
        ]}
      >
        <Text
          numberOfLines={2}
          style={[styles.title, isSmall && styles.titleSmall]}
        >
          {event.title}
        </Text>
        <Text numberOfLines={1} style={styles.meta}>
          {formatEventCardLocationTime(event)}
        </Text>
        <Text numberOfLines={1} style={styles.host}>
          {formatEventCardHost(event)}
        </Text>
        <EventTagRow maxTags={3} showHash={false} singleLine tags={event.tags} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: uiConfig.eventCardBorderRadius,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
    backgroundColor: theme.colors.surfaceFrost,
    ...theme.shadows.sm,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    position: 'absolute',
    gap: theme.spacing.xs,
  },
  title: {
    ...theme.textStyles.titleL,
    fontSize: theme.typography.sizes.lg,
  },
  titleSmall: {
    fontSize: theme.typography.sizes.sm,
  },
  meta: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  host: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
});
