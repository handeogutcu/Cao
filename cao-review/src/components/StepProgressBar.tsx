import { StyleSheet, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

type StepProgressBarProps = {
  currentStep: number;
  totalSteps: number;
  style?: ViewStyle;
};

export function StepProgressBar({ currentStep, totalSteps, style }: StepProgressBarProps) {
  const progress = totalSteps > 0 ? (currentStep + 1) / totalSteps : 0;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${Math.min(progress * 100, 100)}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  track: {
    height: theme.spacing.xs,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.borderRadius.full,
  },
});
