import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type ToggleFieldProps = {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  style?: ViewStyle;
};

export function ToggleField({
  label,
  description,
  value,
  onValueChange,
  disabled = false,
  style,
}: ToggleFieldProps) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      style={({ pressed }) => [
        styles.container,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <View style={styles.textWrap}>
        <Text style={styles.label}>{label}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      <View style={[styles.track, value && styles.trackOn]}>
        <View style={[styles.thumb, value && styles.thumbOn]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  textWrap: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  label: {
    ...theme.textStyles.bodyStrong,
  },
  description: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  track: {
    width: theme.spacing['2xl'] + theme.spacing.sm,
    height: theme.spacing.xl,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    padding: theme.spacing.xs,
    justifyContent: 'center',
  },
  trackOn: {
    backgroundColor: theme.colors.accentMuted,
    borderColor: theme.colors.borderAccent,
  },
  thumb: {
    width: theme.spacing.lg,
    height: theme.spacing.lg,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.textMuted,
  },
  thumbOn: {
    alignSelf: 'flex-end',
    backgroundColor: theme.colors.accent,
  },
  disabled: {
    opacity: theme.opacity.disabled,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
