import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type SocialProvider = 'google' | 'apple';

type SocialAuthButtonProps = {
  provider: SocialProvider;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
};

const LABELS: Record<SocialProvider, string> = {
  google: copy.auth.continueWithGoogle,
  apple: copy.auth.continueWithApple,
};

const ICONS: Record<SocialProvider, string> = {
  google: 'G',
  apple: '',
};

export function SocialAuthButton({
  provider,
  onPress,
  loading = false,
  disabled = false,
  style,
}: SocialAuthButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      hitSlop={{
        top: theme.layout.buttonHitSlop,
        bottom: theme.layout.buttonHitSlop,
        left: theme.layout.buttonHitSlop,
        right: theme.layout.buttonHitSlop,
      }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors.textPrimary} />
      ) : (
        <>
          <Text style={styles.icon}>{ICONS[provider]}</Text>
          <Text style={styles.label}>{LABELS[provider]}</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.md,
    minHeight: theme.layout.buttonSecondaryHeight,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.layout.buttonPaddingHorizontalSecondary,
    paddingVertical: theme.spacing.md,
  },
  icon: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.textPrimary,
    width: theme.layout.iconSize.sm,
    textAlign: 'center',
  },
  label: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.textPrimary,
  },
  disabled: {
    opacity: theme.opacity.disabled,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
