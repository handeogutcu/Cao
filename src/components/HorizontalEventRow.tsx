import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { uiConfig } from '@/config/uiConfig';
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
            borderRadius={uiConfig.eventCardBorderRadius}
            event={event}
            imageHeight={uiConfig.card.small.imageHeight}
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
    gap: uiConfig.homeSectionHeaderGap,
  },
  scrollContent: {
    gap: uiConfig.carouselGap,
    paddingRight: uiConfig.homeScreenPaddingHorizontal,
  },
  card: {
    width: uiConfig.card.small.width,
  },
});
