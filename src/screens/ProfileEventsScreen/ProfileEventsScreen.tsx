import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { EmptyState, LoadingState, ScreenContainer, ScreenHeader, ContentColumn } from '@/components';
import {
  ProfileEventCollectionChips,
  ProfileUpcomingEventRow,
  PROFILE_EVENT_COLLECTIONS,
  type ProfileEventCollection,
} from '@/components/profile';
import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import { ROUTES } from '@/constants/routes';
import { layout } from '@/constants/theme';
import { useProfile } from '@/hooks/useProfile';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import type { MockEvent } from '@/types/models';
import type { ProfileEventsScreenProps } from '@/types/navigation';

function getSectionTitle(tab: ProfileEventCollection): string {
  switch (tab) {
    case 'hosted':
      return copy.profile.myEvents.hosted;
    case 'saved':
      return copy.profile.sections.saved;
    case 'joined':
    default:
      return copy.profile.myEvents.joined;
  }
}

function getEmptyMessage(tab: ProfileEventCollection): string {
  switch (tab) {
    case 'hosted':
      return copy.profile.myEvents.empty;
    case 'saved':
      return copy.profile.empty.saved;
    case 'joined':
    default:
      return copy.profile.empty.upcoming;
  }
}

type ProfileEventsPageProps = {
  tab: ProfileEventCollection;
  events: MockEvent[];
  isLoading: boolean;
  pageWidth: number;
  onOpenEvent: (eventId: string) => void;
  onExplore: () => void;
};

function ProfileEventsPage({
  tab,
  events,
  isLoading,
  pageWidth,
  onOpenEvent,
  onExplore,
}: ProfileEventsPageProps) {
  return (
    <View style={{ width: pageWidth }}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{getSectionTitle(tab)}</Text>
        <Text style={styles.sectionCount}>{events.length}</Text>
      </View>

      {isLoading && events.length === 0 ? (
        <LoadingState message={copy.common.loading} />
      ) : events.length === 0 ? (
        <EmptyState
          compact
          title={getEmptyMessage(tab)}
          actionLabel={copy.common.exploreMore}
          onAction={onExplore}
          style={styles.emptyState}
        />
      ) : (
        <View style={styles.cardList}>
          {events.map((event) => (
            <ProfileUpcomingEventRow
              key={event.id}
              event={event}
              onPress={() => onOpenEvent(event.id)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

export function ProfileEventsScreen({ navigation, route }: ProfileEventsScreenProps) {
  const initialTab = route.params?.initialTab ?? 'joined';
  const [activeTab, setActiveTab] = useState<ProfileEventCollection>(initialTab);
  const pagerRef = useRef<FlatList<ProfileEventCollection>>(null);
  const { contentWidth } = useResponsiveLayout();
  const { joinedEvents, hostedEvents, savedEvents, isLoading } = useProfile();

  const pageWidth = useMemo(
    () => contentWidth - 2 * premiumLayout.screenPadding,
    [contentWidth],
  );

  const eventsByTab = useMemo(
    () => ({
      joined: joinedEvents,
      hosted: hostedEvents,
      saved: savedEvents,
    }),
    [hostedEvents, joinedEvents, savedEvents],
  );

  const initialTabIndex = Math.max(0, PROFILE_EVENT_COLLECTIONS.indexOf(initialTab));

  useEffect(() => {
    if (!route.params?.initialTab) {
      return;
    }

    const tab = route.params.initialTab;
    const index = PROFILE_EVENT_COLLECTIONS.indexOf(tab);
    setActiveTab(tab);

    if (index >= 0) {
      pagerRef.current?.scrollToIndex({ index, animated: false });
    }
  }, [route.params?.initialTab]);

  const handleTabChange = useCallback((tab: ProfileEventCollection) => {
    setActiveTab(tab);
    const index = PROFILE_EVENT_COLLECTIONS.indexOf(tab);

    if (index >= 0) {
      pagerRef.current?.scrollToIndex({ index, animated: true });
    }
  }, []);

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
      const tab = PROFILE_EVENT_COLLECTIONS[index];

      if (tab) {
        setActiveTab(tab);
      }
    },
    [pageWidth],
  );

  const openEventDetail = (eventId: string) => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, {
      screen: ROUTES.EventDetail,
      params: { eventId },
    });
  };

  const exploreEvents = () => {
    navigation.getParent()?.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
  };

  return (
    <ScreenContainer scrollable padded={false} style={styles.screen}>
      <ScreenHeader onBack={() => navigation.goBack()} />
      <ContentColumn style={styles.body}>
        <ProfileEventCollectionChips value={activeTab} onChange={handleTabChange} />

        <FlatList
          ref={pagerRef}
          data={[...PROFILE_EVENT_COLLECTIONS]}
          horizontal
          pagingEnabled
          bounces={false}
          decelerationRate="fast"
          disableIntervalMomentum
          nestedScrollEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          initialScrollIndex={initialTabIndex}
          getItemLayout={(_, index) => ({
            length: pageWidth,
            offset: pageWidth * index,
            index,
          })}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          onScrollToIndexFailed={(info) => {
            pagerRef.current?.scrollToOffset({
              offset: pageWidth * info.index,
              animated: false,
            });
          }}
          renderItem={({ item: tab }) => (
            <ProfileEventsPage
              tab={tab}
              events={eventsByTab[tab]}
              isLoading={isLoading}
              pageWidth={pageWidth}
              onOpenEvent={openEventDetail}
              onExplore={exploreEvents}
            />
          )}
          style={styles.pager}
        />
      </ContentColumn>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: premiumColors.background,
  },
  body: {
    paddingHorizontal: premiumLayout.screenPadding,
    gap: premiumLayout.rowGap,
    paddingBottom: layout.screenBottomPaddingWithTab,
  },
  pager: {
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: premiumLayout.profileHeaderToCards,
  },
  sectionTitle: {
    ...premiumTypography.cardTitle,
    fontSize: 18,
  },
  sectionCount: {
    ...premiumTypography.body,
    fontSize: 14,
    color: premiumColors.textMuted,
  },
  cardList: {
    gap: premiumLayout.ticketCardGap,
  },
  emptyState: {
    marginTop: premiumLayout.rowGap,
  },
});
