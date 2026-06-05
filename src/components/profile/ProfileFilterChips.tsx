import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { copy } from '@/constants/copy';
import { premiumColors, premiumGradients, premiumLayout } from '@/constants/premiumTheme';
import type { ProfileTicketFilter } from '@/utils/profileUpcomingItems';

export const PROFILE_TICKET_FILTERS = ['all', 'approved', 'pending', 'past'] as const satisfies readonly ProfileTicketFilter[];

type ProfileFilterChipsProps = {
  value: ProfileTicketFilter;
  onChange: (filter: ProfileTicketFilter) => void;
};

const FILTER_LABELS: Record<ProfileTicketFilter, string> = {
  all: copy.profile.filters.all,
  approved: copy.profile.filters.approved,
  pending: copy.profile.filters.pending,
  past: copy.profile.filters.past,
};

const FILTER_OPTIONS: Array<{ id: ProfileTicketFilter; label: string }> = PROFILE_TICKET_FILTERS.map(
  (id) => ({ id, label: FILTER_LABELS[id] }),
);

export function ProfileFilterChips({ value, onChange }: ProfileFilterChipsProps) {
  return (
    <View style={styles.row}>
      {FILTER_OPTIONS.map((option) => {
        const isSelected = option.id === value;

        if (isSelected) {
          return (
            <Pressable
              key={option.id}
              accessibilityRole="button"
              accessibilityState={{ selected: true }}
              onPress={() => onChange(option.id)}
              style={styles.chipPressable}
            >
              <LinearGradient
                colors={[...premiumGradients.neon]}
                end={{ x: 1, y: 0.5 }}
                start={{ x: 0, y: 0.5 }}
                style={styles.chipSelected}
              >
                <Text numberOfLines={1} style={styles.chipTextSelected}>
                  {option.label}
                </Text>
              </LinearGradient>
            </Pressable>
          );
        }

        return (
          <Pressable
            key={option.id}
            accessibilityRole="button"
            onPress={() => onChange(option.id)}
            style={styles.chip}
          >
            <Text numberOfLines={1} style={styles.chipText}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    flexDirection: 'row',
    gap: premiumLayout.chipGap,
    paddingBottom: premiumLayout.profileChipsToHeader,
  },
  chipPressable: {
    flex: 1,
  },
  chip: {
    flex: 1,
    height: premiumLayout.chipHeight,
    borderRadius: premiumLayout.pillRadius,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: premiumColors.chipBgUnselected,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.chipBorder,
  },
  chipSelected: {
    flex: 1,
    height: premiumLayout.chipHeight,
    borderRadius: premiumLayout.pillRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: premiumColors.chipText,
    textAlign: 'center',
  },
  chipTextSelected: {
    fontSize: 13,
    fontWeight: '600',
    color: premiumColors.textPrimary,
    textAlign: 'center',
  },
});
