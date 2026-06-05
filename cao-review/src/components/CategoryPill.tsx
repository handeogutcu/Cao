import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type CategoryPillProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
};

export function CategoryPill({
  label,
  selected = false,
  onPress,
  style,
}: CategoryPillProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      disabled={!onPress}
      hitSlop={{
        top: theme.layout.buttonHitSlop,
        bottom: theme.layout.buttonHitSlop,
        left: theme.layout.buttonHitSlop,
        right: theme.layout.buttonHitSlop,
      }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.pill,
        selected && styles.pillSelected,
        pressed && onPress && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    minHeight: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  pillSelected: {
    backgroundColor: theme.colors.accentMuted,
    borderColor: theme.colors.borderAccent,
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  labelSelected: {
    color: theme.colors.accentSoft,
    fontWeight: theme.typography.weights.semibold,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
