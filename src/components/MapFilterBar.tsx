import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { getEventCategoryLabel } from '@/constants/eventCategories';
import { premiumColors, premiumGradients, premiumLayout } from '@/constants/premiumTheme';
import { theme } from '@/constants/theme';
import { EventCategory } from '@/types/enums';

type MapFilterBarProps = {
  categories: EventCategory[];
  selectedCategory?: EventCategory | null;
  onSelectCategory?: (category: EventCategory | null) => void;
  style?: ViewStyle;
};

type ChipOption = {
  id: EventCategory | null;
  label: string;
};

export function MapFilterBar({
  categories,
  selectedCategory = null,
  onSelectCategory,
  style,
}: MapFilterBarProps) {
  const options: ChipOption[] = [
    { id: null, label: copy.common.all },
    ...categories.map((category) => ({
      id: category,
      label: getEventCategoryLabel(category),
    })),
  ];

  return (
    <View style={[styles.container, style]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {options.map((option) => {
          const isSelected = selectedCategory === option.id;

          if (isSelected) {
            return (
              <Pressable
                key={option.label}
                accessibilityRole="button"
                accessibilityState={{ selected: true }}
                onPress={() => {
                  if (option.id !== null) {
                    onSelectCategory?.(null);
                  }
                }}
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
              key={option.label}
              accessibilityRole="button"
              onPress={() => onSelectCategory?.(option.id)}
              style={styles.chip}
            >
              <Text numberOfLines={1} style={styles.chipText}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: theme.spacing.sm,
  },
  scrollContent: {
    gap: premiumLayout.chipGap,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
  },
  chipPressable: {
    flexShrink: 0,
  },
  chip: {
    flexShrink: 0,
    height: premiumLayout.chipHeight,
    borderRadius: premiumLayout.pillRadius,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: premiumColors.chipBgUnselected,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.chipBorder,
  },
  chipSelected: {
    height: premiumLayout.chipHeight,
    borderRadius: premiumLayout.pillRadius,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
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
