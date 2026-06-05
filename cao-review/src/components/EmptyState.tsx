import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

type EmptyStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  compact?: boolean;
  style?: ViewStyle;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  compact = false,
  style,
}: EmptyStateProps) {
  return (
    <View style={[styles.container, compact && styles.containerCompact, style]}>
      <View style={styles.iconWrap}>
        <Text style={styles.icon}>◆</Text>
      </View>
      <Text style={[styles.title, compact && styles.titleCompact]}>{title}</Text>
      {description ? (
        <Text style={[styles.description, compact && styles.descriptionCompact]}>{description}</Text>
      ) : null}
      {actionLabel && onAction ? (
        <PrimaryButton label={actionLabel} onPress={onAction} style={styles.action} />
      ) : null}
      {secondaryActionLabel && onSecondaryAction ? (
        <SecondaryButton
          label={secondaryActionLabel}
          onPress={onSecondaryAction}
          style={styles.action}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing['2xl'],
    gap: theme.spacing.lg,
  },
  containerCompact: {
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  iconWrap: {
    width: theme.spacing['3xl'],
    height: theme.spacing['3xl'],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.accentMuted,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
    marginBottom: theme.spacing.xs,
  },
  icon: {
    fontSize: theme.typography.sizes.xl,
    color: theme.colors.accentSoft,
    fontWeight: theme.typography.weights.bold,
  },
  title: {
    ...theme.textStyles.titleL,
    textAlign: 'center',
  },
  titleCompact: {
    ...theme.textStyles.sectionHeader,
  },
  description: {
    ...theme.textStyles.body,
    textAlign: 'center',
    maxWidth: 320,
  },
  descriptionCompact: {
    ...theme.textStyles.caption,
  },
  action: {
    marginTop: theme.spacing.lg,
    alignSelf: 'stretch',
  },
});
