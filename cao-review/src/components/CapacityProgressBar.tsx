import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy, formatCopy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type CapacityProgressBarProps = {
  goingCount: number;
  capacity: number;
  style?: ViewStyle;
};

export function CapacityProgressBar({ goingCount, capacity, style }: CapacityProgressBarProps) {
  const progress = capacity > 0 ? Math.min(goingCount / capacity, 1) : 0;
  const isFull = goingCount >= capacity;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        <Text style={styles.label}>{copy.profile.capacity.label}</Text>
        <Text style={[styles.count, isFull && styles.countFull]}>
          {formatCopy(copy.profile.capacity.count, { goingCount, capacity })}
        </Text>
      </View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${progress * 100}%` },
            isFull && styles.fillFull,
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  count: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
    fontWeight: theme.typography.weights.semibold,
  },
  countFull: {
    color: theme.colors.warning,
  },
  track: {
    height: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.borderRadius.full,
  },
  fillFull: {
    backgroundColor: theme.colors.warning,
  },
});
