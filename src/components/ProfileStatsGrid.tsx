import { StyleSheet, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

import { ProfileStatTile } from './ProfileStatTile';

type StatItem = {
  label: string;
  value: number | string;
};

type ProfileStatsGridProps = {
  stats: StatItem[];
  style?: ViewStyle;
};

export function ProfileStatsGrid({ stats, style }: ProfileStatsGridProps) {
  return (
    <View style={[styles.grid, style]}>
      {stats.map((stat) => (
        <ProfileStatTile key={stat.label} label={stat.label} value={stat.value} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    gap: theme.spacing.lg,
  },
});
