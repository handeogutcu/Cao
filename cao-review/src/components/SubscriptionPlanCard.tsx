import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import type { MockPlan } from '@/types/models';

import { DiscountBadge } from './DiscountBadge';

type SubscriptionPlanCardProps = {
  plan: MockPlan;
  selected?: boolean;
  onSelect?: () => void;
  style?: ViewStyle;
};

export function SubscriptionPlanCard({
  plan,
  selected = false,
  onSelect,
  style,
}: SubscriptionPlanCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: plan.currency,
  }).format(plan.price);

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      disabled={!onSelect}
      onPress={onSelect}
      style={({ pressed }) => [
        styles.card,
        selected && styles.cardSelected,
        plan.recommended && styles.cardRecommended,
        pressed && onSelect && styles.pressed,
        style,
      ]}
    >
      <View style={styles.header}>
        <Text style={styles.name}>{plan.name}</Text>
        {plan.discountLabel ? <DiscountBadge label={plan.discountLabel} /> : null}
      </View>
      <Text style={styles.price}>
        {formattedPrice}
        <Text style={styles.interval}> / {plan.billingInterval}</Text>
      </Text>
      <View style={styles.features}>
        {plan.features.map((feature) => (
          <Text key={feature} style={styles.feature}>
            ✓ {feature}
          </Text>
        ))}
      </View>
      {plan.recommended ? (
        <Text style={styles.recommended}>{copy.common.recommended}</Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  cardSelected: {
    borderColor: theme.colors.borderAccent,
    backgroundColor: theme.colors.accentMuted,
  },
  cardRecommended: {
    ...theme.shadows.glowAccent,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  name: {
    ...theme.textStyles.sectionHeader,
  },
  price: {
    ...theme.textStyles.titleL,
    color: theme.colors.accentSoft,
  },
  interval: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  features: {
    gap: theme.spacing.sm,
  },
  feature: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
  },
  recommended: {
    ...theme.textStyles.label,
    color: theme.colors.accent,
    alignSelf: 'flex-start',
  },
});
