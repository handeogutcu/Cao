import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import { EventType } from '@/types/enums';

type PriceSectionProps = {
  eventType: EventType;
  price: number | null;
  currency?: string;
  style?: ViewStyle;
};

export function PriceSection({
  eventType,
  price,
  currency = 'USD',
  style,
}: PriceSectionProps) {
  const isFree = eventType === EventType.Free || price === null || price === 0;
  const formattedPrice = isFree
    ? copy.common.free
    : new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(price);

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{copy.eventDetail.price.label}</Text>
      <Text style={[styles.price, isFree && styles.priceFree]}>{formattedPrice}</Text>
      {!isFree ? (
        <Text style={styles.note}>{copy.eventDetail.price.includesNote}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.sm,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  label: {
    ...theme.textStyles.label,
  },
  price: {
    ...theme.textStyles.titleL,
    color: theme.colors.warning,
  },
  priceFree: {
    color: theme.colors.success,
  },
  note: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
});
