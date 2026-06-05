import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors } from '@/constants/premiumTheme';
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
      <LinearGradient
        colors={['#07070C', '#101018', '#14151E', '#0A0A10']}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.35, 0.72, 1]}
        start={{ x: 0, y: 0 }}
        style={StyleSheet.absoluteFillObject}
      />
      <LinearGradient
        colors={['transparent', 'rgba(255, 47, 174, 0.08)', 'transparent']}
        end={{ x: 0.8, y: 0.9 }}
        start={{ x: 0.2, y: 0.1 }}
        style={styles.glow}
      />
      <View style={styles.grid}>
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
    overflow: 'hidden',
    backgroundColor: premiumColors.background,
  },
  glow: {
    ...StyleSheet.absoluteFillObject,
  },
  grid: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.08,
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
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
  },
});
