import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type MapPinProps = {
  label?: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
};

export function MapPin({ label, selected = false, onPress, style }: MapPinProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.pin,
        selected && styles.pinSelected,
        pressed && onPress && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.icon, selected && styles.iconSelected]}>📍</Text>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pin: {
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  pinSelected: {
    transform: [{ scale: 1.1 }],
  },
  icon: {
    fontSize: theme.typography.sizes.xl,
  },
  iconSelected: {
    fontSize: theme.typography.sizes['2xl'],
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.textPrimary,
    backgroundColor: theme.colors.surfaceGlass,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
