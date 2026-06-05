import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type MapViewProps = {
  children?: ReactNode;
  style?: ViewStyle;
};

export function MapView({ children, style }: MapViewProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.grid}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  grid: {
    flex: 1,
    position: 'relative',
  },
});
