import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import { brandPalette } from '@/constants/brandGradients';
import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

type CompactActionTone = 'neutral' | 'accent' | 'brand';

type CompactActionPillProps = {
  label: string;
  onPress?: () => void;
  loading?: boolean;
  tone?: CompactActionTone;
  style?: ViewStyle;
};

export function CompactActionPill({
  label,
  onPress,
  loading = false,
  tone = 'neutral',
  style,
}: CompactActionPillProps) {
  const pillStyle =
    tone === 'brand' ? styles.compactBrand : tone === 'accent' ? styles.compactAccent : styles.compactNeutral;
  const labelStyle =
    tone === 'brand'
      ? styles.compactBrandLabel
      : tone === 'accent'
        ? styles.compactAccentLabel
        : styles.compactNeutralLabel;
  const spinnerColor =
    tone === 'brand'
      ? brandPalette.magenta
      : tone === 'accent'
        ? theme.colors.accentSoft
        : theme.colors.textMuted;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.compactPill,
        pillStyle,
        loading && styles.compactDisabled,
        pressed && !loading && onPress && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={spinnerColor} size="small" />
      ) : (
        <Text style={labelStyle}>{label}</Text>
      )}
    </Pressable>
  );
}

type ModerationActionsProps = {
  onApprove?: () => void;
  onReject?: () => void;
  approveLoading?: boolean;
  rejectLoading?: boolean;
  variant?: 'default' | 'compact';
  style?: ViewStyle;
};

export function ModerationActions({
  onApprove,
  onReject,
  approveLoading = false,
  rejectLoading = false,
  variant = 'default',
  style,
}: ModerationActionsProps) {
  if (variant === 'compact') {
    return (
      <View style={[styles.compactContainer, style]}>
        {onReject ? (
          <CompactActionPill label={copy.common.reject} loading={rejectLoading} onPress={onReject} />
        ) : null}
        {onApprove ? (
          <CompactActionPill
            label={copy.common.approve}
            loading={approveLoading}
            tone="brand"
            onPress={onApprove}
          />
        ) : null}
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      {onReject ? (
        <SecondaryButton
          label={copy.common.reject}
          loading={rejectLoading}
          onPress={onReject}
          style={styles.button}
        />
      ) : null}
      {onApprove ? (
        <PrimaryButton
          label={copy.common.approve}
          loading={approveLoading}
          onPress={onApprove}
          style={styles.button}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  button: {
    flex: 1,
  },
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    flexShrink: 0,
  },
  compactPill: {
    minHeight: 36,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactNeutral: {
    backgroundColor: theme.colors.surfaceGlass,
    borderColor: theme.colors.borderGlass,
  },
  compactAccent: {
    backgroundColor: theme.colors.accentMuted,
    borderColor: theme.colors.borderAccent,
  },
  compactBrand: {
    backgroundColor: 'rgba(208, 0, 255, 0.12)',
    borderColor: 'rgba(208, 0, 255, 0.22)',
  },
  compactNeutralLabel: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
    fontWeight: theme.typography.weights.semibold,
  },
  compactAccentLabel: {
    ...theme.textStyles.caption,
    color: theme.colors.accentSoft,
    fontWeight: theme.typography.weights.semibold,
  },
  compactBrandLabel: {
    ...theme.textStyles.caption,
    color: brandPalette.magenta,
    fontWeight: theme.typography.weights.semibold,
  },
  compactDisabled: {
    opacity: theme.opacity.disabled,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
