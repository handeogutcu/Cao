import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type PlaceholderMapViewProps = {
  message?: string;
  style?: ViewStyle;
};

export function PlaceholderMapView({
  message = copy.map.preview,
  style,
}: PlaceholderMapViewProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.pattern}>
        {Array.from({ length: 6 }).map((_, row) => (
          <View key={row} style={styles.row}>
            {Array.from({ length: 4 }).map((__, col) => (
              <View key={col} style={styles.cell} />
            ))}
          </View>
        ))}
      </View>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  pattern: {
    ...StyleSheet.absoluteFillObject,
    opacity: theme.opacity.glass,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  message: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
    backgroundColor: theme.colors.surfaceGlass,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
  },
});
