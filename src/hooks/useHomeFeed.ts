import { useCallback, useEffect, useMemo, useState } from 'react';

import { HOME_FEED_CATEGORY_SECTIONS } from '@/constants/eventCategories';
import { getEvents } from '@/services/eventService';
import { useAuthStore } from '@/store/authStore';
import { useFollowingStore } from '@/store/followingStore';
import { useSelectedCityStore } from '@/store/selectedCityStore';
import type { EventCategory } from '@/types/enums';
import type { MockEvent } from '@/types/models';
import {
  filterHomeCategoryEvents,
  filterNearYouEvents,
  type EventDiscoveryContext,
} from '@/utils/eventDiscovery';

export function useHomeFeed(initialCity?: string) {
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const blockedByUser = useFollowingStore((state) => state.blockedByUser);
  const isBlocked = useFollowingStore((state) => state.isBlocked);
  const selectedCity = useSelectedCityStore((state) => state.selectedCity);
  const setSelectedCity = useSelectedCityStore((state) => state.setSelectedCity);
  const [allEvents, setAllEvents] = useState<MockEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const discoveryContext: EventDiscoveryContext = useMemo(
    () => ({ userId }),
    [userId],
  );

  const loadEvents = useCallback(async () => {
    setIsLoading(true);
    const result = await getEvents({ viewerUserId: userId });
    setAllEvents(result.data ?? []);
    setIsLoading(false);
  }, [userId]);

  const visibleEvents = useMemo(() => {
    return allEvents.filter((event) => !isBlocked(userId, event.host.id));
  }, [allEvents, blockedByUser, isBlocked, userId]);

  const sections = useMemo(() => {
    const categorySections = HOME_FEED_CATEGORY_SECTIONS.reduce(
      (accumulator, section) => {
        accumulator[section.category] = filterHomeCategoryEvents(
          visibleEvents,
          section.category,
          selectedCity,
          discoveryContext,
        );
        return accumulator;
      },
      {} as Record<EventCategory, MockEvent[]>,
    );

    return {
      nearYou: filterNearYouEvents(visibleEvents, selectedCity, discoveryContext),
      categories: categorySections,
    };
  }, [discoveryContext, selectedCity, visibleEvents]);

  const hasVisibleEvents = useMemo(() => {
    if (sections.nearYou.length > 0) {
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
  }, [initialCity, setSelectedCity]);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  return {
    selectedCity,
    setSelectedCity,
    sections,
    categorySections: HOME_FEED_CATEGORY_SECTIONS,
    hasVisibleEvents,
    isLoading,
    isRefreshing,
    refresh,
  };
}

export type HomeFeedSectionKey = keyof ReturnType<typeof useHomeFeed>['sections'];
