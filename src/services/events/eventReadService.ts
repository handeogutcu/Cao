import { subHours } from 'date-fns';

import { isSupabaseConfigured } from '@/services/mockMode';
import { getMyTickets } from '@/services/ticketService';
import { getSupabaseClient, mapSupabaseError } from '@/services/supabase';
import type { DbEvent } from '@/types/database';
import { TicketStatus } from '@/types/enums';
import type { MockEvent } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';

import { filterMockEvents, resolveMockEventById } from './eventMockFallback';
import { mapDbEventsWithHosts } from './eventMappers';
import type { EventFilters } from './eventTypes';

export async function getEvents(
  filters: EventFilters = {},
): Promise<ServiceResult<MockEvent[]>> {
  if (!isSupabaseConfigured()) {
    return ok(filterMockEvents(filters));
  }

  try {
    const client = getSupabaseClient();
    let query = client.from('events').select('*');

    if (filters.city) {
      query = query.eq('city', filters.city);
    }
    if (filters.category) {
      query = query.eq('category', filters.category);
    }
    if (filters.hostId) {
      query = query.eq('host_id', filters.hostId);
    }

    const { data, error } = await query;
    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    const events = await mapDbEventsWithHosts((data ?? []) as unknown as DbEvent[]);
    return ok(events);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getEventById(eventId: string): Promise<ServiceResult<MockEvent>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  if (!isSupabaseConfigured()) {
    const event = resolveMockEventById(eventId);

    if (!event) {
      return fail(ServiceErrorCode.NotFound, 'Event not found.');
    }

    return ok(event);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client.from('events').select('*').eq('id', eventId).single();

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    const [event] = await mapDbEventsWithHosts([data as unknown as DbEvent]);
    return ok(event);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getHostedEvents(hostId: string): Promise<ServiceResult<MockEvent[]>> {
  return getEvents({ hostId });
}

export async function getJoinedEvents(userId: string): Promise<ServiceResult<MockEvent[]>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  const ticketsResult = await getMyTickets(userId);
  if (ticketsResult.error) {
    return fail(ticketsResult.error.code, ticketsResult.error.message);
  }

  const approvedEventIds = [
    ...new Set(
      (ticketsResult.data ?? [])
        .filter(
          (ticket) =>
            ticket.status === TicketStatus.Approved || ticket.status === TicketStatus.CheckedIn,
        )
        .map((ticket) => ticket.eventId),
    ),
  ];

  const events: MockEvent[] = [];
  for (const eventId of approvedEventIds) {
    const eventResult = await getEventById(eventId);
    if (eventResult.data) {
      events.push(eventResult.data);
    }
  }

  return ok(events);
}

export function computeAddressUnlockTime(event: MockEvent): Date | null {
  if (event.autoUnlockHoursBefore == null) {
    return null;
  }

  const eventStart = new Date(`${event.date}T${event.startTime}`);
  return subHours(eventStart, event.autoUnlockHoursBefore);
}
