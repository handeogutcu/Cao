import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { getEventCategoryLabel } from '@/constants/eventCategories';
import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';
import { formatDateTime, formatGoingCount, formatPrice } from '@/utils/formatEvent';

import { EventTypeBadge } from './EventTypeBadge';
import { ProfileAvatar } from './ProfileAvatar';
import { SaveEventButton } from './SaveEventButton';

type SmallEventCardProps = {
  event: MockEvent;
  onPress?: () => void;
  style?: ViewStyle;
};

export function SmallEventCard({ event, onPress, style }: SmallEventCardProps) {
  const formattedDate = formatDateTime(event.date, event.startTime);
  const priceLabel = formatPrice(event.price, event.currency);

  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && onPress && styles.pressed, style]}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: event.coverImage }} style={styles.image} />
        <View style={styles.imageOverlay}>
          <EventTypeBadge eventType={event.eventType} />
          <SaveEventButton eventId={event.id} eventTitle={event.title} />
        </View>
      </View>

      <View style={styles.body}>
        <Text numberOfLines={1} style={styles.category}>
          {getEventCategoryLabel(event.category)}
        </Text>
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

        <View style={styles.divider} />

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
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.layout.eventCardRadius,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
    ...theme.shadows.card,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  imageWrap: {
    height: theme.layout.smallCardImageSize + theme.spacing['3xl'],
    width: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.gradientOverlay,
  },
  body: {
    padding: theme.layout.cardPaddingCompact,
    gap: theme.spacing.md,
  },
  category: {
    ...theme.textStyles.label,
    color: theme.colors.accentSoft,
  },
  title: {
    ...theme.textStyles.sectionHeader,
    marginBottom: theme.spacing.sm,
  },
  metaBlock: {
    gap: theme.spacing.sm,
  },
  meta: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.sm,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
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
    marginTop: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  going: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    flex: 1,
  },
  pricePill: {
    paddingHorizontal: theme.spacing.md,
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
