import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type ProfileStatTileProps = {
  label: string;
  value: number | string;
  style?: ViewStyle;
};

export function ProfileStatTile({ label, value, style }: ProfileStatTileProps) {
  return (
    <View style={[styles.tile, style]}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.xs,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  value: {
    ...theme.textStyles.sectionHeader,
    color: theme.colors.accentSoft,
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
});
