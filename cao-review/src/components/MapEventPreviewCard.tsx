import { format, parseISO } from 'date-fns';
import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';
import { formatPrice } from '@/utils/formatEvent';

type MapEventPreviewCardProps = {
  event: MockEvent;
  onPress?: () => void;
  style?: ViewStyle;
};

export function MapEventPreviewCard({ event, onPress, style }: MapEventPreviewCardProps) {
  const formattedDate = format(parseISO(event.date), 'MMM d');
  const priceLabel = formatPrice(event.price, event.currency);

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
        <Text style={styles.meta}>
          {formattedDate} · {event.locationName}
        </Text>
        <View style={styles.pricePill}>
          <Text style={styles.price}>{priceLabel}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceGlass,
    borderRadius: theme.layout.eventCardRadius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
    ...theme.shadows.md,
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
    gap: theme.spacing.md,
  },
  title: {
    ...theme.textStyles.sectionHeader,
  },
  meta: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  pricePill: {
    alignSelf: 'flex-start',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.accentMuted,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
  },
  price: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.accentSoft,
    fontSize: theme.typography.sizes.sm,
  },
});
