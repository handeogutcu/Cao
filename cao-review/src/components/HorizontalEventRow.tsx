import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';
import type { MockEvent } from '@/types/models';

import { SectionHeader } from './SectionHeader';
import { SmallEventCard } from './SmallEventCard';

type HorizontalEventRowProps = {
  title: string;
  events: MockEvent[];
  onEventPress?: (event: MockEvent) => void;
  onSeeAll?: () => void;
  style?: ViewStyle;
};

export function HorizontalEventRow({
  title,
  events,
  onEventPress,
  onSeeAll,
  style,
}: HorizontalEventRowProps) {
  return (
    <View style={[styles.container, style]}>
      <SectionHeader
        actionLabel={onSeeAll ? copy.common.seeAll : undefined}
        onAction={onSeeAll}
        title={title}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {events.map((event) => (
          <SmallEventCard
            key={event.id}
            event={event}
            onPress={onEventPress ? () => onEventPress(event) : undefined}
            style={styles.card}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.layout.sectionHeaderGap,
  },
  scrollContent: {
    gap: theme.layout.cardStackGap,
    paddingRight: theme.spacing.lg,
  },
  card: {
    width: theme.layout.horizontalCardWidth,
  },
});
