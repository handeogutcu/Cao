import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { brandGradients } from '@/constants/brandGradients';
import { premiumColors } from '@/constants/premiumTheme';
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
  if (selected) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: true }}
        disabled={!onPress}
        hitSlop={{
          top: theme.layout.buttonHitSlop,
          bottom: theme.layout.buttonHitSlop,
          left: theme.layout.buttonHitSlop,
          right: theme.layout.buttonHitSlop,
        }}
        onPress={onPress}
        style={({ pressed }) => [styles.chipPressable, pressed && onPress && styles.pressed, style]}
      >
        <LinearGradient
          colors={[...brandGradients.neon]}
          end={{ x: 1, y: 0.5 }}
          start={{ x: 0, y: 0.5 }}
          style={styles.pillSelected}
        >
          <Text style={styles.labelSelected}>{label}</Text>
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: false }}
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
        pressed && onPress && styles.pressed,
        style,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chipPressable: {
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
  },
  pill: {
    minHeight: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: premiumColors.chipBgUnselected,
    borderWidth: 1,
    borderColor: premiumColors.chipBorder,
  },
  pillSelected: {
    minHeight: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  labelSelected: {
    ...theme.textStyles.caption,
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.weights.semibold,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
