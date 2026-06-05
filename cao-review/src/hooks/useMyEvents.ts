import { useCallback, useEffect, useMemo, useState } from 'react';
import { isPast, parseISO } from 'date-fns';

import { getEventById as getStaticEventById } from '@/data/mockEvents';
import { getHostedEvents } from '@/services/hostService';
import { getMyTickets } from '@/services/ticketService';
import { useAuthStore } from '@/store/authStore';
import { EventStatus, TicketStatus } from '@/types/enums';
import type { MockEvent, MockTicket } from '@/types/models';

function isPastEvent(event: MockEvent): boolean {
  return (
    event.status === EventStatus.Ended ||
    event.status === EventStatus.Cancelled ||
    isPast(parseISO(event.date))
  );
}

export function useMyEvents() {
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const [hostedEvents, setHostedEvents] = useState<MockEvent[]>([]);
  const [tickets, setTickets] = useState<MockTicket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadEvents = useCallback(async () => {
    if (!userId) {
      setHostedEvents([]);
      setTickets([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 280));

    const [hostedResult, ticketsResult] = await Promise.all([
      getHostedEvents(userId),
      getMyTickets(userId),
    ]);

    if (hostedResult.error) {
      setError(hostedResult.error.message);
    }

    setHostedEvents(hostedResult.data ?? []);
    setTickets(ticketsResult.data ?? []);
    setIsLoading(false);
  }, [userId]);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  const joinedEvents = useMemo(() => {
    const approvedTickets = tickets.filter((ticket) => ticket.status === TicketStatus.Approved);
    const eventIds = [...new Set(approvedTickets.map((ticket) => ticket.eventId))];
    return eventIds
      .map((eventId) => getStaticEventById(eventId))
      .filter((event): event is MockEvent => event != null);
  }, [tickets]);

  const pendingRequests = useMemo(() => {
    const pendingTickets = tickets.filter((ticket) => ticket.status === TicketStatus.Pending);
    const eventIds = [...new Set(pendingTickets.map((ticket) => ticket.eventId))];
    return eventIds
      .map((eventId) => getStaticEventById(eventId))
      .filter((event): event is MockEvent => event != null);
  }, [tickets]);

  const pastEvents = useMemo(() => {
    const ticketEventIds = new Set(tickets.map((ticket) => ticket.eventId));
    const fromTickets = [...ticketEventIds]
      .map((eventId) => getStaticEventById(eventId))
      .filter((event): event is MockEvent => event != null && isPastEvent(event));

    const fromHosted = hostedEvents.filter(isPastEvent);
    const merged = new Map<string, MockEvent>();

    for (const event of [...fromTickets, ...fromHosted]) {
      merged.set(event.id, event);
    }

    return [...merged.values()];
  }, [hostedEvents, tickets]);

  const hasAnyEvents =
    hostedEvents.length > 0 ||
    joinedEvents.length > 0 ||
    pendingRequests.length > 0 ||
    pastEvents.length > 0;

  return {
    hostedEvents,
    joinedEvents,
    pendingRequests,
    pastEvents,
    hasAnyEvents,
    isLoading,
    error,
    refresh: loadEvents,
  };
}
