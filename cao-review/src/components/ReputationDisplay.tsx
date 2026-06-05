import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type ReputationDisplayProps = {
  score: number;
  rating: number;
  reportsCount?: number;
  style?: ViewStyle;
};

export function ReputationDisplay({
  score,
  rating,
  reportsCount = 0,
  style,
}: ReputationDisplayProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.stat}>
        <Text style={styles.value}>{score}</Text>
        <Text style={styles.label}>{copy.profile.reputation.title}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.stat}>
        <Text style={styles.value}>★ {rating.toFixed(1)}</Text>
        <Text style={styles.label}>{copy.profile.reputation.rating}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.stat}>
        <Text style={styles.value}>{reportsCount}</Text>
        <Text style={styles.label}>{copy.profile.reputation.reports}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  value: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.accentSoft,
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    height: theme.spacing['2xl'],
    backgroundColor: theme.colors.border,
  },
});
