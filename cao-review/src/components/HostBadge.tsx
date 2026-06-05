import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type HostBadgeProps = {
  verified?: boolean;
  rating?: number;
  style?: ViewStyle;
};

export function HostBadge({ verified = false, rating, style }: HostBadgeProps) {
  return (
    <View style={[styles.badge, style]}>
      {verified ? (
        <Text style={styles.verified}>{copy.host.verified}</Text>
      ) : (
        <Text style={styles.label}>{copy.host.label}</Text>
      )}
      {rating !== undefined ? (
        <Text style={styles.rating}>★ {rating.toFixed(1)}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.accentMuted,
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
    fontWeight: theme.typography.weights.semibold,
  },
  verified: {
    ...theme.textStyles.caption,
    color: theme.colors.success,
    fontWeight: theme.typography.weights.semibold,
  },
  rating: {
    ...theme.textStyles.caption,
    color: theme.colors.warning,
    fontWeight: theme.typography.weights.semibold,
  },
});
