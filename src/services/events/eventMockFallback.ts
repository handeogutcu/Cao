import { getEventById as getStaticMockEventById } from '@/data/mockEvents';
import { getUserById, mockCurrentUser } from '@/data/mockUsers';
import {
  getMockEventsState,
  getMockGuestRsvpsState,
  getMockSavedEventIdsState,
  getMockTicketsState,
  setMockEventsState,
  setMockGuestRsvpsState,
  setMockSavedEventIdsState,
  setMockEventInviteCode,
} from '@/services/mockState';
import { EventType, EventVisibility, GuestRsvpStatus, TicketStatus, UserRole } from '@/types/enums';
import type { CreateEventForm, MockEvent, MockGuestRsvp, MockUser } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';
import {
  filterDiscoverableEvents,
  type EventDiscoveryContext,
} from '@/utils/eventDiscovery';

import type { EventFilters } from './eventTypes';

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function generateInviteCode(): string {
  return Math.random().toString(36).slice(2, 10).toUpperCase();
}

export function filterMockEvents(filters: EventFilters): MockEvent[] {
  let events = getMockEventsState();

  if (filters.city) {
    events = events.filter((event) => event.city.toLowerCase() === filters.city!.toLowerCase());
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

  return events;
}

export function resolveMockEventById(eventId: string): MockEvent | null {
  const event =
    getMockEventsState().find((item) => item.id === eventId) ?? getStaticMockEventById(eventId);
  return event ?? null;
}

export function createMockEventFromForm(
  payload: CreateEventForm,
  hostId: string,
): ServiceResult<MockEvent> {
  const events = getMockEventsState();
  const template = events[0];
  if (!template) {
    return fail(ServiceErrorCode.Unknown, 'Mock events are unavailable.');
  }

  const host = getUserById(hostId) ?? { ...mockCurrentUser, id: hostId };
  const visibility =
    payload.eventType === EventType.InviteOnly ? EventVisibility.InviteOnly : payload.visibility;
  const approvalRequired = payload.approvalRequired;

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
    price: null,
    currency: 'USD',
    capacity: payload.capacity,
    goingCount: 0,
    approvalRequired,
    visibility,
    feedVisible: payload.eventType === EventType.InviteOnly ? payload.feedVisible : true,
    dressCode: payload.dressCode.trim(),
    ageLimit: payload.ageLimit,
    reEntryAllowed: payload.reEntryAllowed,
    status: 'published',
    guestAvatars: [],
    tags: payload.tags ?? [],
  };

  setMockEventsState([newEvent, ...events]);
  if (payload.eventType === EventType.InviteOnly) {
    setMockEventInviteCode(newEvent.id, generateInviteCode());
  }
  return ok(newEvent);
}

export function updateMockEvent(
  eventId: string,
  payload: Partial<CreateEventForm>,
): ServiceResult<MockEvent> {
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
    capacity: payload.capacity ?? current.capacity,
    feedVisible: payload.feedVisible ?? current.feedVisible,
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

export function cancelMockEvent(eventId: string): ServiceResult<{ deleted: boolean }> {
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

export function createMockInviteLinkGuestRsvp(
  event: MockEvent,
  displayName: string,
): MockGuestRsvp {
  const guest =
    getUserById(`invite-guest-${displayName}`) ??
    ({
      ...mockCurrentUser,
      id: generateId('invite-guest'),
      displayName,
      username: displayName.toLowerCase().replace(/\s+/g, '-'),
      role: UserRole.Guest,
      bio: '',
      verified: false,
      eventsJoined: 0,
      eventsHosted: 0,
      ticketsCount: 0,
    } satisfies MockUser);

  const rsvps = getMockGuestRsvpsState();
  const newRsvp: MockGuestRsvp = {
    id: generateId('rsvp'),
    eventId: event.id,
    guest,
    status: event.approvalRequired ? GuestRsvpStatus.Pending : GuestRsvpStatus.Approved,
    requestedAt: new Date().toISOString(),
  };

  setMockGuestRsvpsState([newRsvp, ...rsvps]);
  return newRsvp;
}

export function createMockGuestRsvp(event: MockEvent, userId: string): MockGuestRsvp {
  const rsvps = getMockGuestRsvpsState();
  const guest =
    getUserById(userId) ??
    (userId === mockCurrentUser.id ? mockCurrentUser : { ...mockCurrentUser, id: userId });

  const newRsvp: MockGuestRsvp = {
    id: generateId('rsvp'),
    eventId: event.id,
    guest,
    status: event.approvalRequired ? GuestRsvpStatus.Pending : GuestRsvpStatus.Approved,
    requestedAt: new Date().toISOString(),
  };

  setMockGuestRsvpsState([newRsvp, ...rsvps]);
  return newRsvp;
}

export function getMockGuestRsvpStatusForUser(
  eventId: string,
  userId: string,
): GuestRsvpStatus | null {
  const rsvp = getMockGuestList(eventId).find((entry) => entry.guest.id === userId);
  if (rsvp) {
    return rsvp.status;
  }

  const ticket = getMockTicketsState().find(
    (entry) => entry.eventId === eventId && entry.guestId === userId,
  );
  if (!ticket) {
    return null;
  }

  switch (ticket.status) {
    case TicketStatus.Pending:
      return GuestRsvpStatus.Pending;
    case TicketStatus.Approved:
    case TicketStatus.CheckedIn:
      return GuestRsvpStatus.Approved;
    case TicketStatus.Rejected:
      return GuestRsvpStatus.Rejected;
    default:
      return null;
  }
}

export function getMockGuestList(
  eventId: string,
  status?: MockGuestRsvp['status'],
): MockGuestRsvp[] {
  let rsvps = getMockGuestRsvpsState().filter((rsvp) => rsvp.eventId === eventId);

  if (status) {
    rsvps = rsvps.filter((rsvp) => rsvp.status === status);
  }

  return rsvps;
}

export function updateMockGuestRsvpStatus(
  guestRsvpId: string,
  status: MockGuestRsvp['status'],
): ServiceResult<MockGuestRsvp> {
  const rsvps = getMockGuestRsvpsState();
  const index = rsvps.findIndex((rsvp) => rsvp.id === guestRsvpId);

  if (index === -1) {
    return fail(ServiceErrorCode.NotFound, 'Guest RSVP not found.');
  }

  const updated: MockGuestRsvp = {
    ...rsvps[index],
    status,
  };
  const next = [...rsvps];
  next[index] = updated;
  setMockGuestRsvpsState(next);
  return ok(updated);
}

export function saveMockEvent(eventId: string): void {
  const current = getMockSavedEventIdsState();
  if (!current.includes(eventId)) {
    setMockSavedEventIdsState([eventId, ...current]);
  }
}

export function unsaveMockEvent(eventId: string): void {
  setMockSavedEventIdsState(getMockSavedEventIdsState().filter((id) => id !== eventId));
}

export function getMockSavedEvents(): MockEvent[] {
  return getMockSavedEventIdsState()
    .map(
      (eventId) =>
        getStaticMockEventById(eventId) ?? getMockEventsState().find((e) => e.id === eventId),
    )
    .filter((event): event is MockEvent => event != null);
}
