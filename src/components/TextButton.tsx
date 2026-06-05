import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type TextButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
};

export function TextButton({ label, onPress, disabled = false, style }: TextButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      hitSlop={{
        top: theme.layout.buttonHitSlop,
        bottom: theme.layout.buttonHitSlop,
        left: theme.layout.buttonHitSlop,
        right: theme.layout.buttonHitSlop,
      }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.label, disabled && styles.labelDisabled]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: theme.layout.buttonSecondaryHeight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
  },
  label: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.textSecondary,
  },
  labelDisabled: {
    color: theme.colors.disabled,
  },
  disabled: {
    opacity: theme.opacity.disabled,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
