import { subHours } from 'date-fns';

import { BRAND_INVITE_BASE_URL } from '@/constants/brand';
import { getEventById as getMockEventById } from '@/data/mockEvents';
import { getUserById, mockCurrentUser } from '@/data/mockUsers';
import { isSupabaseConfigured } from '@/services/mockMode';
import {
  mapDbEventToMockEvent,
  mapDbGuestToMockGuestRsvp,
  mapDbUserToMockUser,
} from '@/services/mappers/dbMappers';
import {
  getMockEventsState,
  getMockGuestRsvpsState,
  getMockSavedEventIdsState,
  setMockEventsState,
  setMockGuestRsvpsState,
  setMockSavedEventIdsState,
} from '@/services/mockState';
import { createTicket, getMyTickets } from '@/services/ticketService';
import { getSupabaseClient, mapSupabaseError } from '@/services/supabase';
import type { DbEvent, DbUser } from '@/types/database';
import { EventType, EventVisibility, GuestRsvpStatus, TicketStatus } from '@/types/enums';
import type { CreateEventForm, MockEvent, MockGuestRsvp } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';
import {
  filterDiscoverableEvents,
  type EventDiscoveryContext,
} from '@/utils/eventDiscovery';

export interface EventFilters {
  city?: string;
  category?: MockEvent['category'];
  hostId?: string;
  viewerUserId?: string | null;
  publicDiscoveryOnly?: boolean;
}

export interface InviteLinkResult {
  inviteCode: string;
  inviteLink: string;
  expiresAt: string;
}

function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function generateInviteCode(): string {
  return Math.random().toString(36).slice(2, 10).toUpperCase();
}

async function mapDbEventsWithHosts(rows: DbEvent[]): Promise<MockEvent[]> {
  if (rows.length === 0) {
    return [];
  }

  const client = getSupabaseClient();
  const hostIds = [...new Set(rows.map((row) => row.host_id))];
  const { data: hosts, error } = await client.from('users').select('*').in('id', hostIds);

  if (error) {
    throw new Error(error.message);
  }

  const hostMap = new Map(
    (hosts ?? []).map((host) => [host.id, mapDbUserToMockUser(host as unknown as DbUser)]),
  );

  return rows.map((row) =>
    mapDbEventToMockEvent(row, hostMap.get(row.host_id) ?? mockCurrentUser),
  );
}

export async function createEvent(
  payload: CreateEventForm,
  hostId: string,
): Promise<ServiceResult<MockEvent>> {
  if (!payload.title.trim()) {
    return fail(ServiceErrorCode.Validation, 'Event title is required.');
  }

  if (!isSupabaseConfigured()) {
    const events = getMockEventsState();
    const template = events[0];
    if (!template) {
      return fail(ServiceErrorCode.Unknown, 'Mock events are unavailable.');
    }

    const host = getUserById(hostId) ?? { ...mockCurrentUser, id: hostId };
    const visibility =
      payload.eventType === EventType.InviteOnly
        ? EventVisibility.InviteOnly
        : payload.visibility;
    const approvalRequired =
      payload.eventType === EventType.InviteOnly ? true : payload.approvalRequired;

    const newEvent: MockEvent = {
      ...template,
      id: generateId('event'),
      title: payload.title.trim(),
      description: payload.description.trim(),
      category: payload.category,
      eventType: payload.eventType,
      coverImage: payload.coverImage ?? template.coverImage,
      city: payload.city.trim(),
      locationName: payload.locationName.trim(),
      address: payload.address.trim(),
      addressHidden: payload.hideAddressUntilApproval,
      addressUnlocked: !payload.hideAddressUntilApproval,
      autoUnlockHoursBefore: payload.autoUnlockHoursBefore,
      addressManuallyUnlocked: false,
      date: payload.date.trim(),
      startTime: payload.startTime.trim(),
      endTime: payload.endTime.trim(),
      host,
      hostVerified: host.verified,
      hostRating: host.rating,
      price: payload.eventType === EventType.Paid ? payload.price : null,
      currency: payload.currency,
      capacity: payload.capacity,
      goingCount: 0,
      approvalRequired,
      visibility,
      dressCode: payload.dressCode.trim(),
      ageLimit: payload.ageLimit,
      reEntryAllowed: payload.reEntryAllowed,
      status: 'published',
      guestAvatars: [],
      tags: payload.tags ?? [],
    };

    setMockEventsState([newEvent, ...events]);
    return ok(newEvent);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('events')
      .insert({
        host_id: hostId,
        title: payload.title,
        description: payload.description,
        category: payload.category,
        event_type: payload.eventType,
        cover_image_url: payload.coverImage,
        city: payload.city,
        location_name: payload.locationName,
        address: payload.address,
        address_hidden: payload.hideAddressUntilApproval,
        capacity: payload.capacity,
        price: payload.price,
        currency: payload.currency,
        dress_code: payload.dressCode,
        age_limit: payload.ageLimit,
        visibility: payload.visibility,
        approval_required: payload.approvalRequired,
        re_entry_allowed: payload.reEntryAllowed,
      })
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockEvent);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getEvents(
  filters: EventFilters = {},
): Promise<ServiceResult<MockEvent[]>> {
  if (!isSupabaseConfigured()) {
    let events = getMockEventsState();

    if (filters.city) {
      events = events.filter(
        (event) => event.city.toLowerCase() === filters.city!.toLowerCase(),
      );
    }

    if (filters.category) {
      events = events.filter((event) => event.category === filters.category);
    }

    if (filters.hostId) {
      events = events.filter((event) => event.host.id === filters.hostId);
    } else if (filters.publicDiscoveryOnly) {
      const context: EventDiscoveryContext = {
        userId: filters.viewerUserId ?? null,
      };
      events = filterDiscoverableEvents(events, context);
    }

    return ok(events);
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
    const event =
      getMockEventsState().find((item) => item.id === eventId) ??
      getMockEventById(eventId);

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

export async function updateEvent(
  eventId: string,
  payload: Partial<CreateEventForm>,
): Promise<ServiceResult<MockEvent>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  if (!isSupabaseConfigured()) {
    const events = getMockEventsState();
    const index = events.findIndex((event) => event.id === eventId);

    if (index === -1) {
      return fail(ServiceErrorCode.NotFound, 'Event not found.');
    }

    const current = events[index];
    const updated: MockEvent = {
      ...current,
      title: payload.title ?? current.title,
      description: payload.description ?? current.description,
      category: payload.category ?? current.category,
      eventType: payload.eventType ?? current.eventType,
      coverImage: payload.coverImage ?? current.coverImage,
      city: payload.city ?? current.city,
      locationName: payload.locationName ?? current.locationName,
      address: payload.address ?? current.address,
      addressHidden: payload.hideAddressUntilApproval ?? current.addressHidden,
      autoUnlockHoursBefore: payload.autoUnlockHoursBefore ?? current.autoUnlockHoursBefore,
      date: payload.date ?? current.date,
      startTime: payload.startTime ?? current.startTime,
      endTime: payload.endTime ?? current.endTime,
      price: payload.price ?? current.price,
      currency: payload.currency ?? current.currency,
      capacity: payload.capacity ?? current.capacity,
      dressCode: payload.dressCode ?? current.dressCode,
      ageLimit: payload.ageLimit ?? current.ageLimit,
      visibility: payload.visibility ?? current.visibility,
      approvalRequired: payload.approvalRequired ?? current.approvalRequired,
      reEntryAllowed: payload.reEntryAllowed ?? current.reEntryAllowed,
    };

    const next = [...events];
    next[index] = updated;
    setMockEventsState(next);
    return ok(updated);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('events')
      .update(payload as Record<string, unknown>)
      .eq('id', eventId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockEvent);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function deleteEvent(eventId: string): Promise<ServiceResult<{ deleted: boolean }>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  if (!isSupabaseConfigured()) {
    const events = getMockEventsState();
    const index = events.findIndex((event) => event.id === eventId);

    if (index === -1) {
      return fail(ServiceErrorCode.NotFound, 'Event not found.');
    }

    const next = [...events];
    next[index] = { ...next[index], status: 'cancelled' };
    setMockEventsState(next);
    return ok({ deleted: true });
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client
      .from('events')
      .update({ status: 'cancelled' })
      .eq('id', eventId);

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok({ deleted: true });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function requestToJoinEvent(
  eventId: string,
  userId: string,
): Promise<ServiceResult<MockGuestRsvp>> {
  if (!eventId || !userId) {
    return fail(ServiceErrorCode.Validation, 'Event id and user id are required.');
  }

  if (!isSupabaseConfigured()) {
    const eventResult = await getEventById(eventId);
    if (eventResult.error || !eventResult.data) {
      return fail(eventResult.error?.code ?? ServiceErrorCode.NotFound, eventResult.error?.message ?? 'Event not found.');
    }

    const rsvps = getMockGuestRsvpsState();
    const existing = rsvps.find(
      (rsvp) => rsvp.eventId === eventId && rsvp.guest.id === userId,
    );

    if (existing) {
      return ok(existing);
    }

    const event = eventResult.data;
    const guest =
      getUserById(userId) ??
      (userId === mockCurrentUser.id ? mockCurrentUser : { ...mockCurrentUser, id: userId });

    const newRsvp: MockGuestRsvp = {
      id: generateId('rsvp'),
      eventId,
      guest,
      status: event.approvalRequired ? GuestRsvpStatus.Pending : GuestRsvpStatus.Approved,
      requestedAt: new Date().toISOString(),
    };

    setMockGuestRsvpsState([newRsvp, ...rsvps]);

    if (newRsvp.status === GuestRsvpStatus.Approved) {
      await createTicket(eventId, userId);
    }

    return ok(newRsvp);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .upsert({ event_id: eventId, user_id: userId, rsvp_status: 'requested' })
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockGuestRsvp);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function approveGuest(guestRsvpId: string): Promise<ServiceResult<MockGuestRsvp>> {
  if (!guestRsvpId) {
    return fail(ServiceErrorCode.Validation, 'Guest RSVP id is required.');
  }

  if (!isSupabaseConfigured()) {
    const rsvps = getMockGuestRsvpsState();
    const index = rsvps.findIndex((rsvp) => rsvp.id === guestRsvpId);

    if (index === -1) {
      return fail(ServiceErrorCode.NotFound, 'Guest RSVP not found.');
    }

    const current = rsvps[index];
    const updated: MockGuestRsvp = { ...current, status: GuestRsvpStatus.Approved };
    const next = [...rsvps];
    next[index] = updated;
    setMockGuestRsvpsState(next);

    await createTicket(updated.eventId, updated.guest.id);
    return ok(updated);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .update({ approval_status: 'approved' })
      .eq('id', guestRsvpId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    const guest = data as unknown as MockGuestRsvp;
    await createTicket(guest.eventId, guest.guest.id);
    return ok(guest);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function rejectGuest(guestRsvpId: string): Promise<ServiceResult<MockGuestRsvp>> {
  if (!guestRsvpId) {
    return fail(ServiceErrorCode.Validation, 'Guest RSVP id is required.');
  }

  if (!isSupabaseConfigured()) {
    const rsvps = getMockGuestRsvpsState();
    const index = rsvps.findIndex((rsvp) => rsvp.id === guestRsvpId);

    if (index === -1) {
      return fail(ServiceErrorCode.NotFound, 'Guest RSVP not found.');
    }

    const updated: MockGuestRsvp = {
      ...rsvps[index],
      status: GuestRsvpStatus.Rejected,
    };
    const next = [...rsvps];
    next[index] = updated;
    setMockGuestRsvpsState(next);
    return ok(updated);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .update({ approval_status: 'rejected' })
      .eq('id', guestRsvpId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockGuestRsvp);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function checkInGuest(guestRsvpId: string): Promise<ServiceResult<MockGuestRsvp>> {
  if (!guestRsvpId) {
    return fail(ServiceErrorCode.Validation, 'Guest RSVP id is required.');
  }

  if (!isSupabaseConfigured()) {
    const rsvps = getMockGuestRsvpsState();
    const index = rsvps.findIndex((rsvp) => rsvp.id === guestRsvpId);

    if (index === -1) {
      return fail(ServiceErrorCode.NotFound, 'Guest RSVP not found.');
    }

    const updated: MockGuestRsvp = {
      ...rsvps[index],
      status: GuestRsvpStatus.CheckedIn,
    };
    const next = [...rsvps];
    next[index] = updated;
    setMockGuestRsvpsState(next);
    return ok(updated);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .update({ approval_status: GuestRsvpStatus.CheckedIn })
      .eq('id', guestRsvpId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockGuestRsvp);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function restoreGuest(guestRsvpId: string): Promise<ServiceResult<MockGuestRsvp>> {
  if (!guestRsvpId) {
    return fail(ServiceErrorCode.Validation, 'Guest RSVP id is required.');
  }

  if (!isSupabaseConfigured()) {
    const rsvps = getMockGuestRsvpsState();
    const index = rsvps.findIndex((rsvp) => rsvp.id === guestRsvpId);

    if (index === -1) {
      return fail(ServiceErrorCode.NotFound, 'Guest RSVP not found.');
    }

    const updated: MockGuestRsvp = {
      ...rsvps[index],
      status: GuestRsvpStatus.Pending,
    };
    const next = [...rsvps];
    next[index] = updated;
    setMockGuestRsvpsState(next);
    return ok(updated);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .update({ approval_status: GuestRsvpStatus.Pending })
      .eq('id', guestRsvpId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockGuestRsvp);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getGuestList(
  eventId: string,
  status?: MockGuestRsvp['status'],
): Promise<ServiceResult<MockGuestRsvp[]>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  if (!isSupabaseConfigured()) {
    let rsvps = getMockGuestRsvpsState().filter((rsvp) => rsvp.eventId === eventId);

    if (status) {
      rsvps = rsvps.filter((rsvp) => rsvp.status === status);
    }

    return ok(rsvps);
  }

  try {
    const client = getSupabaseClient();
    let query = client.from('event_guests').select('*').eq('event_id', eventId);

    if (status) {
      query = query.eq('approval_status', status);
    }

    const { data, error } = await query;
    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok((data ?? []) as unknown as MockGuestRsvp[]);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function createInviteLink(
  eventId: string,
  options?: { maxUses?: number; expiresInHours?: number },
): Promise<ServiceResult<InviteLinkResult>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  const inviteCode = generateInviteCode();
  const expiresAt = new Date(
    Date.now() + (options?.expiresInHours ?? 72) * 60 * 60 * 1000,
  ).toISOString();
  const inviteLink = `${BRAND_INVITE_BASE_URL}/${inviteCode}`;

  if (!isSupabaseConfigured()) {
    return ok({ inviteCode, inviteLink, expiresAt });
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client.from('invites').insert({
      event_id: eventId,
      invite_code: inviteCode,
      invite_link: inviteLink,
      max_uses: options?.maxUses ?? null,
      expires_at: expiresAt,
    });

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok({ inviteCode, inviteLink, expiresAt });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function requestAccess(
  eventId: string,
  userId: string,
): Promise<ServiceResult<MockGuestRsvp>> {
  return requestToJoinEvent(eventId, userId);
}

export async function joinEvent(
  eventId: string,
  userId: string,
): Promise<ServiceResult<MockGuestRsvp>> {
  return requestToJoinEvent(eventId, userId);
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

export async function saveEvent(
  userId: string,
  eventId: string,
): Promise<ServiceResult<{ saved: boolean }>> {
  if (!userId || !eventId) {
    return fail(ServiceErrorCode.Validation, 'User id and event id are required.');
  }

  if (!isSupabaseConfigured()) {
    const current = getMockSavedEventIdsState();
    if (!current.includes(eventId)) {
      setMockSavedEventIdsState([eventId, ...current]);
    }
    return ok({ saved: true });
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client
      .from('saved_events')
      .upsert({ user_id: userId, event_id: eventId }, { onConflict: 'user_id,event_id' });

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok({ saved: true });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function unsaveEvent(
  userId: string,
  eventId: string,
): Promise<ServiceResult<{ removed: boolean }>> {
  if (!userId || !eventId) {
    return fail(ServiceErrorCode.Validation, 'User id and event id are required.');
  }

  if (!isSupabaseConfigured()) {
    setMockSavedEventIdsState(getMockSavedEventIdsState().filter((id) => id !== eventId));
    return ok({ removed: true });
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client
      .from('saved_events')
      .delete()
      .eq('user_id', userId)
      .eq('event_id', eventId);

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok({ removed: true });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getSavedEvents(userId: string): Promise<ServiceResult<MockEvent[]>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  if (!isSupabaseConfigured()) {
    const events = getMockSavedEventIdsState()
      .map((eventId) => getMockEventById(eventId) ?? getMockEventsState().find((e) => e.id === eventId))
      .filter((event): event is MockEvent => event != null);
    return ok(events);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('saved_events')
      .select('event_id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    const eventIds = (data ?? []).map((row) => String((row as { event_id: string }).event_id));
    const events: MockEvent[] = [];

    for (const eventId of eventIds) {
      const eventResult = await getEventById(eventId);
      if (eventResult.data) {
        events.push(eventResult.data);
      }
    }

    return ok(events);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export function computeAddressUnlockTime(event: MockEvent): Date | null {
  if (event.autoUnlockHoursBefore == null) {
    return null;
  }

  const eventStart = new Date(`${event.date}T${event.startTime}`);
  return subHours(eventStart, event.autoUnlockHoursBefore);
}
