import { useCallback, useEffect, useMemo, useState } from 'react';
import { isPast, parseISO } from 'date-fns';

import { getEventById as getStaticEventById } from '@/data/mockEvents';
import { getCurrentUser } from '@/services/authService';
import { getJoinedEvents, getSavedEvents } from '@/services/eventService';
import { getHostedEvents } from '@/services/hostService';
import { getMyTickets } from '@/services/ticketService';
import { getUserProfile } from '@/services/userService';
import { useAuthStore } from '@/store/authStore';
import { useSavedEventsStore } from '@/store/savedEventsStore';
import { EventStatus } from '@/types/enums';
import type { MockEvent, MockTicket, MockUser } from '@/types/models';

function isUpcomingEvent(event: MockEvent): boolean {
  if (event.status === EventStatus.Live) {
    return true;
  }

  if (event.status === EventStatus.Cancelled || event.status === EventStatus.Ended) {
    return false;
  }

  return !isPast(parseISO(event.date));
}

async function loadUserData(userId: string) {
  const [ticketsResult, hostedResult, joinedResult, savedResult] = await Promise.all([
    getMyTickets(userId),
    getHostedEvents(userId),
    getJoinedEvents(userId),
    getSavedEvents(userId),
  ]);

  return {
    tickets: ticketsResult.data ?? [],
    hostedEvents: hostedResult.data ?? [],
    joinedEvents: joinedResult.data ?? [],
    savedEvents: savedResult.data ?? [],
  };
}

export function useProfile() {
  const storeUser = useAuthStore((state) => state.user);
  const savedEventIds = useSavedEventsStore((state) => state.savedEventIds);
  const [profile, setProfile] = useState<MockUser | null>(storeUser);
  const [tickets, setTickets] = useState<MockTicket[]>([]);
  const [hostedEvents, setHostedEvents] = useState<MockEvent[]>([]);
  const [joinedEvents, setJoinedEvents] = useState<MockEvent[]>([]);
  const [savedEvents, setSavedEvents] = useState<MockEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProfile = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 280));

    const sessionResult = await getCurrentUser();
    const resolvedUser = sessionResult.data ?? storeUser;

    if (sessionResult.error && !resolvedUser) {
      setError(sessionResult.error.message);
      setTickets([]);
      setHostedEvents([]);
      setJoinedEvents([]);
      setSavedEvents([]);
      setIsLoading(false);
      return;
    }

    if (!resolvedUser) {
      setProfile(null);
      setTickets([]);
      setHostedEvents([]);
      setJoinedEvents([]);
      setSavedEvents([]);
      setIsLoading(false);
      return;
    }

    const profileResult = await getUserProfile(resolvedUser.id);
    const profileUser = profileResult.data ?? resolvedUser;

    setProfile(profileUser);

    const userData = await loadUserData(profileUser.id);
    setTickets(userData.tickets);
    setHostedEvents(userData.hostedEvents);
    setJoinedEvents(userData.joinedEvents);
    setSavedEvents(userData.savedEvents);
    useSavedEventsStore.getState().hydrateSavedEvents(userData.savedEvents.map((event) => event.id));
    setIsLoading(false);
  }, [storeUser]);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  useEffect(() => {
    if (storeUser) {
      setProfile((current) => current ?? storeUser);
    }
  }, [storeUser]);

  useEffect(() => {
    if (savedEvents.length > 0) {
      return;
    }

    const resolved = savedEventIds
      .map((eventId) => getStaticEventById(eventId))
      .filter((event): event is MockEvent => event != null);

    if (resolved.length > 0) {
      setSavedEvents(resolved);
    }
  }, [savedEventIds, savedEvents.length]);

  const upcomingEvents = useMemo(
    () => joinedEvents.filter(isUpcomingEvent),
    [joinedEvents],
  );

  const pastEvents = useMemo(
    () => joinedEvents.filter((event) => !isUpcomingEvent(event)),
    [joinedEvents],
  );

  const stats = useMemo(
    () => ({
      ticketsCount: profile?.ticketsCount ?? tickets.length,
      eventsHosted: profile?.eventsHosted ?? hostedEvents.length,
      eventsJoined: profile?.eventsJoined ?? joinedEvents.length,
      friendsCount: profile?.friendsCount ?? 0,
    }),
    [hostedEvents.length, joinedEvents.length, profile, tickets.length],
  );

  const updateProfile = useCallback(async (_updates: Partial<MockUser>) => {
    return { success: false as const, error: 'Profile editing is not implemented yet.' };
  }, []);

  return {
    profile,
    tickets,
    hostedEvents,
    joinedEvents,
    upcomingEvents,
    pastEvents,
    savedEvents,
    stats,
    isLoading,
    error,
    refresh: loadProfile,
    updateProfile,
  };
}
