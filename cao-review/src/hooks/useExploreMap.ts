import { useCallback, useEffect, useMemo, useState } from 'react';

import { EVENT_CATEGORY_IDS } from '@/constants/eventCategories';
import { getEvents } from '@/services/eventService';
import { useAuthStore } from '@/store/authStore';
import { EventCategory, EventType } from '@/types/enums';
import type { MockEvent } from '@/types/models';
import { filterDiscoverableEvents, type EventDiscoveryContext } from '@/utils/eventDiscovery';

export function useExploreMap(initialCity?: string) {
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const [selectedCity, setSelectedCity] = useState(initialCity ?? '');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<EventCategory | null>(null);
  const [eventTypeFilter, setEventTypeFilter] = useState<EventType | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [allEvents, setAllEvents] = useState<MockEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const discoveryContext: EventDiscoveryContext = useMemo(
    () => ({ userId }),
    [userId],
  );

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      const result = await getEvents({
        publicDiscoveryOnly: true,
        viewerUserId: userId,
      });

      if (!cancelled) {
        setAllEvents(result.data ?? []);
        setIsLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const filteredEvents = useMemo(() => {
    let events: MockEvent[] = filterDiscoverableEvents(allEvents, discoveryContext);

    if (selectedCity.trim()) {
      const city = selectedCity.trim().toLowerCase();
      events = events.filter((event) => event.city.toLowerCase().includes(city));
    }

    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      events = events.filter(
        (event) =>
          event.title.toLowerCase().includes(query) ||
          event.locationName.toLowerCase().includes(query) ||
          event.tags.some((tag) => tag.toLowerCase().includes(query)),
      );
    }

    if (categoryFilter) {
      events = events.filter((event) => event.category === categoryFilter);
    }

    if (eventTypeFilter) {
      events = events.filter((event) => event.eventType === eventTypeFilter);
    }

    return events;
  }, [allEvents, categoryFilter, discoveryContext, eventTypeFilter, searchQuery, selectedCity]);

  const selectedEvent = useMemo(
    () => filteredEvents.find((event) => event.id === selectedEventId) ?? null,
    [filteredEvents, selectedEventId],
  );

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setCategoryFilter(null);
    setEventTypeFilter(null);
  }, []);

  return {
    selectedCity,
    setSelectedCity,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    eventTypeFilter,
    setEventTypeFilter,
    selectedEventId,
    setSelectedEventId,
    selectedEvent,
    filteredEvents,
    categoryOptions: EVENT_CATEGORY_IDS,
    clearFilters,
    isLoading,
  };
}
