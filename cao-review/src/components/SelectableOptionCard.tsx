import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type SelectableOptionCardProps = {
  title: string;
  description?: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
};

export function SelectableOptionCard({
  title,
  description,
  selected = false,
  onPress,
  style,
}: SelectableOptionCardProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        selected && styles.cardSelected,
        pressed && onPress && styles.pressed,
        style,
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, selected && styles.titleSelected]}>{title}</Text>
        <View style={[styles.radio, selected && styles.radioSelected]}>
          {selected ? <View style={styles.radioDot} /> : null}
        </View>
      </View>
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    gap: theme.spacing.sm,
  },
  cardSelected: {
    borderColor: theme.colors.borderAccent,
    backgroundColor: theme.colors.accentMuted,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  title: {
    ...theme.textStyles.bodyStrong,
    flex: 1,
  },
  titleSelected: {
    color: theme.colors.accentSoft,
  },
  description: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
  },
  radio: {
    width: theme.spacing.lg,
    height: theme.spacing.lg,
    borderRadius: theme.borderRadius.full,
    borderWidth: 2,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: theme.colors.accent,
  },
  radioDot: {
    width: theme.spacing.sm,
    height: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.accent,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
