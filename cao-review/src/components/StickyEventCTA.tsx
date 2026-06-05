import { StyleSheet, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

import { PrimaryButton } from './PrimaryButton';

type StickyEventCTAProps = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
};

export function StickyEventCTA({
  label,
  onPress,
  loading = false,
  disabled = false,
  style,
}: StickyEventCTAProps) {
  return (
    <View style={[styles.container, style]}>
      <PrimaryButton
        disabled={disabled}
        label={label}
        loading={loading}
        onPress={onPress}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: theme.layout.bottomCTAHeight,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    paddingVertical: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceGlass,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.border,
  },
  button: {
    width: '100%',
  },
});
