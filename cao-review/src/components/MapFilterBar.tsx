import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { getEventCategoryLabel } from '@/constants/eventCategories';
import { theme } from '@/constants/theme';
import { EventCategory } from '@/types/enums';

import { CategoryPill } from './CategoryPill';

type MapFilterBarProps = {
  categories: EventCategory[];
  selectedCategory?: EventCategory | null;
  onSelectCategory?: (category: EventCategory | null) => void;
  style?: ViewStyle;
};

export function MapFilterBar({
  categories,
  selectedCategory = null,
  onSelectCategory,
  style,
}: MapFilterBarProps) {
  return (
    <View style={[styles.container, style]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        <CategoryPill
          label={copy.common.all}
          onPress={onSelectCategory ? () => onSelectCategory(null) : undefined}
          selected={selectedCategory === null}
        />
        {categories.map((category) => (
          <CategoryPill
            key={category}
            label={getEventCategoryLabel(category)}
            onPress={onSelectCategory ? () => onSelectCategory(category) : undefined}
            selected={selectedCategory === category}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: theme.spacing.sm,
  },
  scrollContent: {
    gap: theme.spacing.sm,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
  },
});
