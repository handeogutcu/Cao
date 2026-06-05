import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { getEventCategoryLabel } from '@/constants/eventCategories';
import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';
import { formatDateTime, formatGoingCount, formatPrice } from '@/utils/formatEvent';

import { EventTypeBadge } from './EventTypeBadge';
import { ProfileAvatar } from './ProfileAvatar';
import { SaveEventButton } from './SaveEventButton';

type FeaturedEventCardProps = {
  event: MockEvent;
  onPress?: () => void;
  style?: ViewStyle;
};

export function FeaturedEventCard({ event, onPress, style }: FeaturedEventCardProps) {
  const formattedDate = formatDateTime(event.date, event.startTime, event.endTime);
  const priceLabel = formatPrice(event.price, event.currency);

  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && onPress && styles.pressed, style]}
    >
      <Image source={{ uri: event.coverImage }} style={styles.image} />
      <LinearGradient
        colors={['transparent', theme.colors.gradientOverlay, theme.colors.background]}
        locations={[0.2, 0.55, 1]}
        style={styles.gradient}
      />

      <View style={styles.topRow}>
        <EventTypeBadge eventType={event.eventType} />
        <SaveEventButton eventId={event.id} eventTitle={event.title} />
      </View>

      <View style={styles.content}>
        <Text style={styles.category}>{getEventCategoryLabel(event.category)}</Text>
        <Text numberOfLines={2} style={styles.title}>
          {event.title}
        </Text>

        <View style={styles.metaBlock}>
          <Text numberOfLines={1} style={styles.meta}>
            {formattedDate}
          </Text>
          <Text numberOfLines={1} style={styles.meta}>
            {event.locationName} · {event.city}
          </Text>
        </View>

        <View style={styles.hostRow}>
          <ProfileAvatar size="sm" uri={event.host.avatarUrl} verified={event.hostVerified} />
          <Text numberOfLines={1} style={styles.hostName}>
            {event.host.displayName}
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.going}>{formatGoingCount(event.goingCount, event.capacity)}</Text>
          <View style={styles.pricePill}>
            <Text style={styles.price}>{priceLabel}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: theme.layout.featuredImageHeight,
    borderRadius: theme.layout.eventCardRadius,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
    ...theme.shadows.card,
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
  topRow: {
    position: 'absolute',
    top: theme.spacing.lg,
    left: theme.spacing.lg,
    right: theme.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  content: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.layout.cardPadding,
    gap: theme.spacing.md,
  },
  category: {
    ...theme.textStyles.label,
    color: theme.colors.accentSoft,
  },
  title: {
    ...theme.textStyles.titleL,
    marginBottom: theme.spacing.sm,
  },
  metaBlock: {
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  meta: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  hostName: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  going: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    flex: 1,
  },
  pricePill: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.accentMuted,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
    ...theme.shadows.glowAccent,
  },
  price: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.accentSoft,
    fontSize: theme.typography.sizes.md,
  },
});
