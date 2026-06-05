import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type VerifiedMemberBadgeProps = {
  style?: ViewStyle;
};

export function VerifiedMemberBadge({ style }: VerifiedMemberBadgeProps) {
  return (
    <View style={[styles.badge, style]}>
      <Text style={styles.icon}>✓</Text>
      <Text style={styles.label}>{copy.profile.verifiedMember}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.accentMuted,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
  },
  icon: {
    ...theme.textStyles.caption,
    color: theme.colors.success,
    fontWeight: theme.typography.weights.bold,
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.accentSoft,
    fontWeight: theme.typography.weights.semibold,
  },
});
