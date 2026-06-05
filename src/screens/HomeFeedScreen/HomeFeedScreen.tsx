import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import {
  CitySelectorSheet,
  ContentColumn,
  EmptyState,
  FeaturedEventCard,
  FeedHeader,
  HomeEventCarousel,
  LoadingState,
  ScreenContainer,
  SectionHeader,
} from '@/components';
import { uiConfig } from '@/config/uiConfig';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { layout } from '@/constants/theme';
import { headerContentInset } from '@/constants/screenLayout';
import { useHomeFeed } from '@/hooks/useHomeFeed';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import type { HomeFeedScreenProps } from '@/types/navigation';

export function HomeFeedScreen({ navigation }: HomeFeedScreenProps) {
  const { selectedCity, setSelectedCity, sections, categorySections, hasVisibleEvents, isLoading } =
    useHomeFeed();
  const { carouselCardWidth, carouselFullWidthCardWidth } = useResponsiveLayout();
  const [citySelectorVisible, setCitySelectorVisible] = useState(false);

  const openExplore = () => {
    navigation.navigate(ROUTES.ExploreMap);
  };

  const openCreateEvent = () => {
    navigation.getParent()?.navigate(ROUTES.CreateTab, { screen: ROUTES.CreateHub });
  };

  const openNotifications = () => {
    navigation.navigate(ROUTES.Notifications);
  };

  const openEvent = (eventId: string) => {
    navigation.navigate(ROUTES.EventDetail, { eventId });
  };

  const openSearch = () => {
    navigation.navigate(ROUTES.Search, { originTab: ROUTES.HomeTab });
  };

  const headerProps = {
    onCityPress: () => setCitySelectorVisible(true),
    onNotificationsPress: openNotifications,
    onSearchPress: openSearch,
    selectedCity,
  };

  const cardStyle = [styles.carouselCard, { width: carouselCardWidth }];

  return (
    <ScreenContainer padded={false}>
      <ContentColumn>
        <FeedHeader {...headerProps} />
      </ContentColumn>

      {isLoading ? (
        <LoadingState message={copy.homeFeed.loading} />
      ) : !hasVisibleEvents ? (
        <ContentColumn style={styles.emptyStateColumn}>
          <EmptyState
            compact
            title={copy.profile.empty.discover}
            actionLabel={copy.common.exploreMore}
            onAction={openExplore}
            textActionLabel={copy.profile.hostEventCta}
            onTextAction={openCreateEvent}
            style={styles.emptyState}
          />
        </ContentColumn>
      ) : (
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <ContentColumn>
            {sections.nearYou.length > 0 ? (
              <View style={styles.section}>
                <SectionHeader title={copy.homeFeed.sections.nearYou} />
                <HomeEventCarousel contentContainerStyle={styles.carouselRow}>
                  {sections.nearYou.map((event) => (
                    <FeaturedEventCard
                      key={event.id}
                      event={event}
                      onPress={() => openEvent(event.id)}
                      style={cardStyle}
                    />
                  ))}
                </HomeEventCarousel>
              </View>
            ) : null}

            {categorySections.map((section) => {
              const events = sections.categories[section.category];
              if (events.length === 0) {
                return null;
              }

              const isSingleCategoryEvent = events.length === 1;
              const categoryCardStyle = [
                styles.carouselCard,
                {
                  width: isSingleCategoryEvent ? carouselFullWidthCardWidth : carouselCardWidth,
                },
              ];

              return (
                <View key={section.category} style={styles.section}>
                  <SectionHeader title={section.title} />
                  {isSingleCategoryEvent ? (
                    <FeaturedEventCard
                      event={events[0]!}
                      onPress={() => openEvent(events[0]!.id)}
                      style={categoryCardStyle}
                    />
                  ) : (
                    <HomeEventCarousel contentContainerStyle={styles.carouselRow}>
                      {events.map((event) => (
                        <FeaturedEventCard
                          key={event.id}
                          event={event}
                          onPress={() => openEvent(event.id)}
                          style={categoryCardStyle}
                        />
                      ))}
                    </HomeEventCarousel>
                  )}
                </View>
              );
            })}

            <View style={styles.bottomSpacer} />
          </ContentColumn>
        </ScrollView>
      )}

      <CitySelectorSheet
        cities={copy.homeFeed.cities}
        selectedCity={selectedCity}
        visible={citySelectorVisible}
        onClose={() => setCitySelectorVisible(false)}
        onSelect={setSelectedCity}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingTop: headerContentInset,
    paddingBottom: layout.screenBottomPaddingWithTab,
  },
  section: {
    marginBottom: uiConfig.homeSectionSpacing,
    paddingHorizontal: uiConfig.homeScreenPaddingHorizontal,
    gap: uiConfig.homeSectionHeaderGap,
  },
  carouselRow: {
    gap: uiConfig.carouselGap,
  },
  carouselCard: {
    maxWidth: '100%',
  },
  emptyStateColumn: {
    flex: 1,
    paddingTop: uiConfig.homeSectionSpacing,
  },
  emptyState: {
    flex: 1,
  },
  bottomSpacer: {
    height: layout.bottomSpacer,
  },
});
