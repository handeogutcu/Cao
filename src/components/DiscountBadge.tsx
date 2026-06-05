import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type DiscountBadgeProps = {
  label: string;
  style?: ViewStyle;
};

export function DiscountBadge({ label, style }: DiscountBadgeProps) {
  return (
    <View style={[styles.badge, style]}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.success,
  },
  label: {
    ...theme.textStyles.label,
    color: theme.colors.textInverse,
    textTransform: 'none',
    letterSpacing: theme.typography.letterSpacing.normal,
  },
});
