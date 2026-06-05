import { Text, View } from 'react-native';

import { SelectableOptionCard } from '@/components';
import { copy } from '@/constants/copy';
import { EVENT_CATEGORIES } from '@/constants/eventCategories';
import { EventCategory } from '@/types/enums';

import { createEventStepStyles } from './createEventStepStyles';

type CategoryStepProps = {
  selectedCategory: EventCategory;
  onSelectCategory: (category: EventCategory) => void;
};

export function CategoryStep({ selectedCategory, onSelectCategory }: CategoryStepProps) {
  return (
    <View style={createEventStepStyles.stepContent}>
      <Text style={createEventStepStyles.stepSubtitle}>{copy.create.wizard.category.subtitle}</Text>
      {EVENT_CATEGORIES.map((category) => (
        <SelectableOptionCard
          key={category.id}
          selected={selectedCategory === category.id}
          title={category.label}
          onPress={() => onSelectCategory(category.id)}
        />
      ))}
    </View>
  );
}
