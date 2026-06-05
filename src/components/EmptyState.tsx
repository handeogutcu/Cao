import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { brandDiamondIcon, brandDiamondIconTextStyle } from '@/constants/brandIcons';
import { brandGradients } from '@/constants/brandGradients';
import { theme } from '@/constants/theme';

import { BrandGradientText } from './BrandGradientText';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';
import { TextButton } from './TextButton';

type EmptyStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  textActionLabel?: string;
  onTextAction?: () => void;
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
  textActionLabel,
  onTextAction,
  compact = false,
  style,
}: EmptyStateProps) {
  return (
    <View style={[styles.container, compact && styles.containerCompact, style]}>
      <View style={styles.iconWrap}>
        <BrandGradientText colors={brandGradients.sparkle} style={styles.icon}>
          {brandDiamondIcon}
        </BrandGradientText>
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
      {textActionLabel && onTextAction ? (
        <TextButton label={textActionLabel} onPress={onTextAction} style={styles.textAction} />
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
    backgroundColor: theme.colors.surfaceFrost,
    borderWidth: 1,
    borderColor: theme.colors.borderGlass,
    marginBottom: theme.spacing.xs,
  },
  icon: {
    ...brandDiamondIconTextStyle,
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
  textAction: {
    marginTop: theme.spacing.sm,
  },
});
