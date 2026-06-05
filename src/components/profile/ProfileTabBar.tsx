import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors, premiumGradients, premiumLayout } from '@/constants/premiumTheme';

export type ProfileMainTab = 'tickets' | 'friends';

type ProfileTabBarProps = {
  value: ProfileMainTab;
  onChange: (tab: ProfileMainTab) => void;
};

const TAB_OPTIONS: Array<{ id: ProfileMainTab; label: string }> = [
  { id: 'tickets', label: copy.profile.tabs.tickets },
  { id: 'friends', label: copy.profile.tabs.friends },
];

export function ProfileTabBar({ value, onChange }: ProfileTabBarProps) {
  return (
    <View style={styles.container}>
      {TAB_OPTIONS.map((tab) => {
        const isActive = tab.id === value;

        return (
          <Pressable
            key={tab.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            onPress={() => onChange(tab.id)}
            style={styles.tabButton}
          >
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>{tab.label}</Text>
            {isActive ? (
              <LinearGradient
                colors={[...premiumGradients.neon]}
                end={{ x: 1, y: 0.5 }}
                start={{ x: 0, y: 0.5 }}
                style={styles.underline}
              />
            ) : (
              <View style={styles.underlinePlaceholder} />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop: premiumLayout.profileTabPaddingTop,
    paddingBottom: premiumLayout.profileTabPaddingBottom,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  tabLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: premiumColors.textMuted,
  },
  tabLabelActive: {
    color: premiumColors.textPrimary,
    fontWeight: '700',
  },
  underline: {
    width: premiumLayout.tabUnderlineWidth,
    height: premiumLayout.tabUnderlineHeight,
    borderRadius: premiumLayout.pillRadius,
  },
  underlinePlaceholder: {
    width: premiumLayout.tabUnderlineWidth,
    height: premiumLayout.tabUnderlineHeight,
  },
});
