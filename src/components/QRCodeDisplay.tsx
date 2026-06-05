import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { copy, formatCopy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import { spacing } from '@/constants/theme';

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
        <QRCode backgroundColor="#FFFFFF" color="#000000" size={size} value={value} />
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
    gap: spacing.md,
  },
  qrWrap: {
    padding: spacing.md,
    backgroundColor: '#FFFFFF',
    borderRadius: premiumLayout.cardRadius,
  },
  expires: {
    ...premiumTypography.caption,
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  disabledLabel: {
    ...premiumTypography.caption,
    color: premiumColors.error,
    textAlign: 'center',
  },
});
