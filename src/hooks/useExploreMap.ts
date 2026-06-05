import { useEffect, useMemo, useState } from 'react';

import { EVENT_CATEGORY_IDS } from '@/constants/eventCategories';
import { getEvents } from '@/services/eventService';
import { useAuthStore } from '@/store/authStore';
import { useFollowingStore } from '@/store/followingStore';
import { useSelectedCityStore } from '@/store/selectedCityStore';
import { EventCategory, EventType } from '@/types/enums';
import type { MockEvent } from '@/types/models';
import { filterDiscoverableEvents, type EventDiscoveryContext } from '@/utils/eventDiscovery';

export function useExploreMap() {
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const isBlocked = useFollowingStore((state) => state.isBlocked);
  const selectedCity = useSelectedCityStore((state) => state.selectedCity);
  const setSelectedCity = useSelectedCityStore((state) => state.setSelectedCity);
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
    let events: MockEvent[] = filterDiscoverableEvents(allEvents, discoveryContext).filter(
      (event) => !isBlocked(userId, event.host.id),
    );

    if (selectedCity.trim()) {
      const city = selectedCity.trim().toLowerCase();
      events = events.filter((event) => event.city.toLowerCase() === city);
    }

    if (categoryFilter) {
      events = events.filter((event) => event.category === categoryFilter);
    }

    if (eventTypeFilter) {
      events = events.filter((event) => event.eventType === eventTypeFilter);
    }

    return events;
  }, [
    allEvents,
    categoryFilter,
    discoveryContext,
    eventTypeFilter,
    isBlocked,
    selectedCity,
    userId,
  ]);

  const selectedEvent = useMemo(
    () => filteredEvents.find((event) => event.id === selectedEventId) ?? null,
    [filteredEvents, selectedEventId],
  );

  useEffect(() => {
    if (filteredEvents.length === 0) {
      setSelectedEventId(null);
      return;
    }

    if (!selectedEventId || !filteredEvents.some((event) => event.id === selectedEventId)) {
      setSelectedEventId(filteredEvents[0].id);
    }
  }, [filteredEvents, selectedEventId]);

  return {
    selectedCity,
    setSelectedCity,
    categoryFilter,
    setCategoryFilter,
    eventTypeFilter,
    setEventTypeFilter,
    selectedEventId,
    setSelectedEventId,
    selectedEvent,
    filteredEvents,
    categoryOptions: EVENT_CATEGORY_IDS,
    isLoading,
  };
}
