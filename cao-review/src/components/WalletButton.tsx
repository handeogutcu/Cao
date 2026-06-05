import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import { WalletPassType } from '@/types/enums';

type WalletButtonProps = {
  passType: WalletPassType;
  onPress: () => void;
  loading?: boolean;
  added?: boolean;
  style?: ViewStyle;
};

const LABELS: Record<WalletPassType, string> = {
  [WalletPassType.Apple]: copy.tickets.wallet.addApple,
  [WalletPassType.Google]: copy.tickets.wallet.addGoogle,
};

export function WalletButton({
  passType,
  onPress,
  loading = false,
  added = false,
  style,
}: WalletButtonProps) {
  const label = added ? copy.tickets.wallet.added : LABELS[passType];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={loading || added}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        added && styles.added,
        pressed && !loading && !added && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors.textPrimary} />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
  },
  label: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.textPrimary,
  },
  added: {
    borderColor: theme.colors.success,
    opacity: theme.opacity.disabled,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
