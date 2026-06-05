import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { copy, formatCopy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type QRCodeDisplayProps = {
  value: string;
  size?: number;
  disabled?: boolean;
  expiresAt?: string;
  refreshIntervalSeconds?: number;
  style?: ViewStyle;
};

export function QRCodeDisplay({
  value,
  size = 200,
  disabled = false,
  expiresAt,
  refreshIntervalSeconds,
  style,
}: QRCodeDisplayProps) {
  return (
    <View style={[styles.container, disabled && styles.disabled, style]}>
      <View style={styles.qrWrap}>
        <QRCode
          backgroundColor={theme.colors.textPrimary}
          color={theme.colors.textInverse}
          size={size}
          value={value}
        />
      </View>
      {refreshIntervalSeconds != null ? (
        <Text style={styles.expires}>
          {formatCopy(copy.tickets.detail.qrRefreshEvery, {
            seconds: refreshIntervalSeconds,
          })}
        </Text>
      ) : null}
      {expiresAt ? (
        <Text style={styles.expires}>
          {formatCopy(copy.tickets.qr.refreshesAt, { expiresAt })}
        </Text>
      ) : null}
      {disabled ? <Text style={styles.disabledLabel}>{copy.tickets.qr.disabled}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: theme.spacing.md,
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  qrWrap: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.textPrimary,
    borderRadius: theme.borderRadius.lg,
  },
  expires: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  disabled: {
    opacity: theme.opacity.disabled,
  },
  disabledLabel: {
    ...theme.textStyles.caption,
    color: theme.colors.error,
  },
});
