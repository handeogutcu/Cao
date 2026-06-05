import { useRef } from 'react';
import { Alert, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import {
  CategoryPill,
  EmptyState,
  EventCard,
  FeaturedEventCard,
  FeedHeader,
  HorizontalEventRow,
  LoadingState,
  ScreenContainer,
  SecondaryButton,
  SectionHeader,
} from '@/components';
import { copy } from '@/constants/copy';
import { HOME_FEED_QUICK_FILTERS } from '@/constants/homeFeedFilters';
import { ROUTES } from '@/constants/routes';
import { spacing, layout } from '@/constants/theme';
import { useHomeFeed } from '@/hooks/useHomeFeed';
import type { HomeFeedScreenProps } from '@/types/navigation';

export function HomeFeedScreen({ navigation }: HomeFeedScreenProps) {
  const searchInputRef = useRef<TextInput>(null);
  const {
    selectedCity,
    setSelectedCity,
    searchQuery,
    setSearchQuery,
    activeFilter,
    toggleFilter,
    clearFilters,
    sections,
    categorySections,
    hasVisibleEvents,
    isLoading,
  } = useHomeFeed();

  const openMap = () => {
    navigation.navigate(ROUTES.ExploreMap);
  };

  const openNotifications = () => {
    navigation.navigate(ROUTES.Notifications);
  };

  const openEvent = (eventId: string) => {
    navigation.navigate(ROUTES.EventDetail, { eventId });
  };

  const headerProps = {
    onNotificationsPress: openNotifications,
    onSearchPress: () => {
      Alert.alert(copy.homeFeed.searchModal.title, copy.homeFeed.searchModal.message);
    },
    onSearchChange: setSearchQuery,
    onSearchClear: () => setSearchQuery(''),
    searchInputRef,
    searchValue: searchQuery,
    selectedCity,
    onCityChange: setSelectedCity,
  };

  if (isLoading) {
    return (
      <ScreenContainer padded={false}>
        <FeedHeader {...headerProps} />
        <LoadingState message={copy.homeFeed.loading} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <FeedHeader {...headerProps} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersRow}
      >
        {HOME_FEED_QUICK_FILTERS.map((filter) => (
          <CategoryPill
            key={filter.id}
            label={filter.label}
            selected={activeFilter === filter.id}
            onPress={() => toggleFilter(filter.id)}
          />
        ))}
      </ScrollView>

      <View style={styles.mapCta}>
        <SecondaryButton label={copy.common.exploreOnMap} onPress={openMap} />
      </View>

      {!hasVisibleEvents ? (
        <EmptyState
          title={copy.emptyStates.noEventsFound.title}
          description={copy.emptyStates.noEventsFound.description}
          actionLabel={copy.emptyStates.noEventsFound.action}
          onAction={clearFilters}
          style={styles.emptyState}
        />
      ) : (
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {sections.trending.length > 0 ? (
            <View style={styles.section}>
              <SectionHeader title={copy.homeFeed.sections.trendingTonight} />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.featuredRow}
              >
                {sections.trending.map((event) => (
                  <FeaturedEventCard
                    key={event.id}
                    event={event}
                    onPress={() => openEvent(event.id)}
                    style={styles.featuredCard}
                  />
                ))}
              </ScrollView>
            </View>
          ) : null}

          {sections.nearYou.length > 0 ? (
            <View style={styles.section}>
              <HorizontalEventRow
                title={copy.homeFeed.sections.nearYou}
                events={sections.nearYou}
                onEventPress={(event) => openEvent(event.id)}
              />
            </View>
          ) : null}

          {categorySections.map((section) => {
            const events = sections.categories[section.category];
            if (events.length === 0) {
              return null;
            }

            return (
              <View key={section.category} style={styles.section}>
                <SectionHeader title={section.title} />
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.categoryRow}
                >
                  {events.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      onPress={() => openEvent(event.id)}
                      style={styles.eventCard}
                    />
                  ))}
                </ScrollView>
              </View>
            );
          })}

          <View style={styles.bottomSpacer} />
        </ScrollView>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  filtersRow: {
    gap: spacing.sm,
    paddingHorizontal: layout.screenPaddingHorizontal,
    paddingBottom: spacing.lg,
  },
  mapCta: {
    paddingHorizontal: layout.screenPaddingHorizontal,
    marginBottom: spacing.lg,
  },
  scroll: {
    paddingBottom: layout.bottomSpacer,
  },
  section: {
    marginBottom: layout.sectionGap,
    paddingHorizontal: layout.screenPaddingHorizontal,
    gap: layout.sectionHeaderGap,
  },
  featuredRow: {
    gap: layout.cardStackGap,
    paddingRight: spacing.lg,
  },
  featuredCard: {
    width: layout.featuredCardWidth,
  },
  categoryRow: {
    gap: layout.cardStackGap,
    paddingRight: spacing.lg,
  },
  eventCard: {
    width: layout.categoryCardWidth,
  },
  emptyState: {
    flex: 1,
    paddingTop: spacing['3xl'],
  },
  bottomSpacer: {
    height: layout.bottomSpacer,
  },
});
