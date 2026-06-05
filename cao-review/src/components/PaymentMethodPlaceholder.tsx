import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type PaymentMethodPlaceholderProps = {
  label?: string;
  onPress?: () => void;
  style?: ViewStyle;
};

export function PaymentMethodPlaceholder({
  label = copy.profile.payment.empty,
  onPress,
  style,
}: PaymentMethodPlaceholderProps) {
  const content = (
    <>
      <Text style={styles.icon}>💳</Text>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.hint}>{copy.profile.payment.placeholder}</Text>
    </>
  );

  if (!onPress) {
    return <View style={[styles.container, style]}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed, style]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing['2xl'],
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  icon: {
    fontSize: theme.typography.sizes['2xl'],
  },
  label: {
    ...theme.textStyles.bodyStrong,
    textAlign: 'center',
  },
  hint: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
});
