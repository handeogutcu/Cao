import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type SectionEmptyHintProps = {
  message: string;
  style?: ViewStyle;
};

export function SectionEmptyHint({ message, style }: SectionEmptyHintProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  message: {
    ...theme.textStyles.body,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
});
