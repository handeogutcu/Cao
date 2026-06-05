import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type RevenuePlaceholderCardProps = {
  label?: string;
  amount?: string;
  onPress?: () => void;
  style?: ViewStyle;
};

export function RevenuePlaceholderCard({
  label = copy.profile.revenue.label,
  amount = '—',
  onPress,
  style,
}: RevenuePlaceholderCardProps) {
  const content = (
    <>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.amount}>{amount}</Text>
      <Text style={styles.note}>{copy.profile.revenue.placeholder}</Text>
    </>
  );

  if (!onPress) {
    return <View style={[styles.card, style]}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: theme.spacing.md,
    padding: theme.layout.cardPadding,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  label: {
    ...theme.textStyles.label,
  },
  amount: {
    ...theme.textStyles.titleXL,
    color: theme.colors.warning,
  },
  note: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
});
