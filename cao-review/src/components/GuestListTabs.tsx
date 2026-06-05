import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';
import { GuestRsvpStatus } from '@/types/enums';

type GuestListTabsProps = {
  tabs: { key: GuestRsvpStatus | 'all'; label: string; count?: number }[];
  activeTab: GuestRsvpStatus | 'all';
  onTabChange: (tab: GuestRsvpStatus | 'all') => void;
  style?: ViewStyle;
};

export function GuestListTabs({ tabs, activeTab, onTabChange, style }: GuestListTabsProps) {
  return (
    <View style={[styles.container, style]}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            onPress={() => onTabChange(tab.key)}
            style={[styles.tab, isActive && styles.tabActive]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>{tab.label}</Text>
            {tab.count !== undefined ? (
              <Text style={[styles.count, isActive && styles.countActive]}>{tab.count}</Text>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  tabActive: {
    backgroundColor: theme.colors.accentMuted,
    borderColor: theme.colors.borderAccent,
  },
  label: {
    ...theme.textStyles.caption,
    color: theme.colors.textSecondary,
    fontWeight: theme.typography.weights.semibold,
  },
  labelActive: {
    color: theme.colors.accentSoft,
  },
  count: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  countActive: {
    color: theme.colors.accent,
  },
});
