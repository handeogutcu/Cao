import { useCallback, useEffect, useMemo, useState } from 'react';

import { HOME_FEED_CATEGORY_SECTIONS } from '@/constants/eventCategories';
import {
  applyHomeFeedFilters,
  type HomeFeedQuickFilterId,
} from '@/constants/homeFeedFilters';
import { mockCurrentUser } from '@/data/mockUsers';
import { getEvents } from '@/services/eventService';
import { useAuthStore } from '@/store/authStore';
import { EventStatus, type EventCategory } from '@/types/enums';
import type { MockEvent } from '@/types/models';
import { filterDiscoverableEvents, type EventDiscoveryContext } from '@/utils/eventDiscovery';

function getTrendingFromEvents(
  events: MockEvent[],
  context: EventDiscoveryContext,
): MockEvent[] {
  const tonight = '2026-05-23';
  const trending = [...events]
    .filter(
      (event) =>
        event.date === tonight ||
        event.status === EventStatus.Live ||
        event.goingCount >= 50,
    )
    .sort((a, b) => b.goingCount - a.goingCount);

  return filterDiscoverableEvents(trending, context);
}

export function useHomeFeed(initialCity?: string) {
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const [selectedCity, setSelectedCity] = useState(initialCity ?? mockCurrentUser.city);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<HomeFeedQuickFilterId | null>(null);
  const [allEvents, setAllEvents] = useState<MockEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const discoveryContext: EventDiscoveryContext = useMemo(
    () => ({ userId }),
    [userId],
  );

  const filterEvents = useCallback(
    (events: MockEvent[]) => applyHomeFeedFilters(events, searchQuery, activeFilter),
    [activeFilter, searchQuery],
  );

  const loadEvents = useCallback(async () => {
    setIsLoading(true);
    const result = await getEvents({
      publicDiscoveryOnly: true,
      viewerUserId: userId,
    });
    setAllEvents(result.data ?? []);
    setIsLoading(false);
  }, [userId]);

  const sections = useMemo(() => {
    const discoverable = filterDiscoverableEvents(allEvents, discoveryContext);
    const categorySections = HOME_FEED_CATEGORY_SECTIONS.reduce(
      (accumulator, section) => {
        accumulator[section.category] = filterEvents(
          discoverable.filter((event) => event.category === section.category),
        );
        return accumulator;
      },
      {} as Record<EventCategory, MockEvent[]>,
    );

    return {
      trending: filterEvents(getTrendingFromEvents(allEvents, discoveryContext)),
      nearYou: filterEvents(
        discoverable.filter(
          (event) => event.city.toLowerCase() === selectedCity.toLowerCase(),
        ),
      ),
      categories: categorySections,
    };
  }, [allEvents, discoveryContext, filterEvents, selectedCity]);

  const hasVisibleEvents = useMemo(() => {
    if (sections.trending.length > 0 || sections.nearYou.length > 0) {
      return true;
    }

    return HOME_FEED_CATEGORY_SECTIONS.some(
      (section) => sections.categories[section.category].length > 0,
    );
  }, [sections]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await loadEvents();
    setIsRefreshing(false);
  }, [loadEvents]);

  useEffect(() => {
    if (initialCity) {
      setSelectedCity(initialCity);
    }
  }, [initialCity]);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  const toggleFilter = useCallback((filterId: HomeFeedQuickFilterId) => {
    setActiveFilter((current) => (current === filterId ? null : filterId));
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setActiveFilter(null);
  }, []);

  return {
    selectedCity,
    setSelectedCity,
    searchQuery,
    setSearchQuery,
    activeFilter,
    toggleFilter,
    clearFilters,
    sections,
    categorySections: HOME_FEED_CATEGORY_SECTIONS,
    hasVisibleEvents,
    isLoading,
    isRefreshing,
    refresh,
  };
}

export type HomeFeedSectionKey = keyof ReturnType<typeof useHomeFeed>['sections'];
