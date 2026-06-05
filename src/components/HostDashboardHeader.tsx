import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumTypography } from '@/constants/premiumTheme';
import { screenHeaderLayout } from '@/constants/screenLayout';
import { theme } from '@/constants/theme';

type HostDashboardHeaderProps = {
  onScanPress: () => void;
  style?: ViewStyle;
};

const ICON_SIZE = theme.layout.iconSize.md;

export function HostDashboardHeader({ onScanPress, style }: HostDashboardHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{copy.profile.host.title}</Text>
      <View style={styles.spacer} />
      <Pressable
        accessibilityLabel={copy.dashboard.scanQr}
        accessibilityRole="button"
        onPress={onScanPress}
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
      >
        <Ionicons color={theme.colors.textPrimary} name="qr-code-outline" size={ICON_SIZE} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: theme.layout.minTouchTarget,
    ...screenHeaderLayout,
    gap: theme.spacing.sm,
  },
  title: {
    ...premiumTypography.screenTitle,
    fontSize: 28,
    flexShrink: 1,
  },
  spacer: {
    flex: 1,
  },
  iconButton: {
    width: theme.layout.minTouchTarget,
    height: theme.layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
