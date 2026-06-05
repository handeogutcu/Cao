import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

type SecondaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
};

const hitSlop = {
  top: theme.layout.buttonHitSlop,
  bottom: theme.layout.buttonHitSlop,
  left: theme.layout.buttonHitSlop,
  right: theme.layout.buttonHitSlop,
};

export function SecondaryButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  style,
}: SecondaryButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      hitSlop={hitSlop}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors.textSecondary} />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: theme.layout.buttonSecondaryHeight,
    backgroundColor: 'transparent',
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.layout.buttonPaddingHorizontalSecondary,
    paddingVertical: theme.spacing.md,
  },
  label: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.md,
  },
  disabled: {
    borderColor: theme.colors.border,
    opacity: theme.opacity.disabled,
  },
  pressed: {
    opacity: theme.opacity.pressed,
    backgroundColor: theme.colors.surfaceElevated,
  },
});
