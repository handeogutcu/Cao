import { useCallback, useEffect, useState } from 'react';

import {
  createEvent,
  deleteEvent,
  getEventById,
  getEvents,
  requestToJoinEvent,
  updateEvent,
  type EventFilters,
} from '@/services/eventService';
import type { CreateEventForm, MockEvent } from '@/types/models';

export function useEvents(filters: EventFilters = {}) {
  const [events, setEvents] = useState<MockEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const city = filters.city;
  const category = filters.category;
  const hostId = filters.hostId;

  const loadEvents = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const result = await getEvents({ city, category, hostId });

    if (result.error) {
      setError(result.error.message);
      setEvents([]);
    } else {
      setEvents(result.data ?? []);
    }

    setIsLoading(false);
  }, [category, city, hostId]);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  const fetchEventById = useCallback(async (eventId: string) => {
    return getEventById(eventId);
  }, []);

  const publishEvent = useCallback(async (payload: CreateEventForm, hostId: string) => {
    return createEvent(payload, hostId);
  }, []);

  const saveEvent = useCallback(async (eventId: string, payload: Partial<CreateEventForm>) => {
    return updateEvent(eventId, payload);
  }, []);

  const removeEvent = useCallback(async (eventId: string) => {
    return deleteEvent(eventId);
  }, []);

  const joinEvent = useCallback(async (eventId: string, userId: string) => {
    return requestToJoinEvent(eventId, userId);
  }, []);

  return {
    events,
    isLoading,
    error,
    refresh: loadEvents,
    fetchEventById,
    publishEvent,
    saveEvent,
    removeEvent,
    joinEvent,
  };
}
