import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy, formatCopy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type CapacityProgressBarProps = {
  capacity: number;
  style?: ViewStyle;
};

export function CapacityProgressBar({ capacity, style }: CapacityProgressBarProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{copy.profile.capacity.label}</Text>
      <Text style={styles.value}>{formatCopy(copy.profile.capacity.maxOnly, { capacity })}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xs,
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  value: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.textSecondary,
  },
});
