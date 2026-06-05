import { ActivityIndicator, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type LoadingStateProps = {
  message?: string;
  compact?: boolean;
  style?: ViewStyle;
};

export function LoadingState({
  message = copy.common.loading,
  compact = false,
  style,
}: LoadingStateProps) {
  return (
    <View style={[styles.container, compact && styles.containerCompact, style]}>
      <View style={styles.indicatorWrap}>
        <ActivityIndicator color={theme.colors.accent} size={compact ? 'small' : 'large'} />
      </View>
      <Text style={[styles.message, compact && styles.messageCompact]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing['2xl'],
    gap: theme.spacing.lg,
    minHeight: theme.spacing['3xl'] * 2,
  },
  containerCompact: {
    flex: 0,
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
    minHeight: theme.spacing['3xl'],
  },
  indicatorWrap: {
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  message: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  messageCompact: {
    ...theme.textStyles.caption,
  },
});
