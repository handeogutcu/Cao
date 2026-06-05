import { getEventById } from '@/data/mockEvents';
import type { MockEvent, MockTicket } from '@/types/models';

export type ProfileTicketStatus = 'going' | 'approved' | 'pending' | 'past';

export type ProfileTicketItem = {
  id: string;
  event: MockEvent;
  ticket?: MockTicket;
  status: ProfileTicketStatus;
};

type BuildProfileTicketItemsInput = {
  approvedTickets: MockTicket[];
  pendingTickets: MockTicket[];
  pastTickets: MockTicket[];
  joinedUpcomingEvents: MockEvent[];
};

export function buildProfileTicketItems({
  approvedTickets,
  pendingTickets,
  pastTickets,
  joinedUpcomingEvents,
}: BuildProfileTicketItemsInput): ProfileTicketItem[] {
  const items = new Map<string, ProfileTicketItem>();

  for (const ticket of approvedTickets) {
    const event = getEventById(ticket.eventId);
    if (!event) {
      continue;
    }

    items.set(event.id, {
      id: `approved-${ticket.id}`,
      event,
      ticket,
      status: 'approved',
    });
  }

  for (const ticket of pendingTickets) {
    const event = getEventById(ticket.eventId);
    if (!event) {
      continue;
    }

    items.set(event.id, {
      id: `pending-${ticket.id}`,
      event,
      ticket,
      status: 'pending',
    });
  }

  for (const ticket of pastTickets) {
    const event = getEventById(ticket.eventId);
    if (!event) {
      continue;
    }

    items.set(event.id, {
      id: `past-${ticket.id}`,
      event,
      ticket,
      status: 'past',
    });
  }

  for (const event of joinedUpcomingEvents) {
    if (items.has(event.id)) {
      continue;
    }

    items.set(event.id, {
      id: `going-${event.id}`,
      event,
      status: 'going',
    });
  }

  return [...items.values()];
}

export type ProfileTicketFilter = 'all' | 'approved' | 'pending' | 'past';

export function filterProfileTicketItems(
  items: ProfileTicketItem[],
  filter: ProfileTicketFilter,
): ProfileTicketItem[] {
  switch (filter) {
    case 'approved':
      return items.filter((item) => item.status === 'approved' || item.status === 'going');
    case 'pending':
      return items.filter((item) => item.status === 'pending');
    case 'past':
      return items.filter((item) => item.status === 'past');
    default:
      return items;
  }
}

/** @deprecated Use ProfileTicketFilter */
export type ProfileUpcomingFilter = ProfileTicketFilter;

/** @deprecated Use ProfileTicketStatus */
export type ProfileUpcomingStatus = ProfileTicketStatus;

/** @deprecated Use ProfileTicketItem */
export type ProfileUpcomingItem = ProfileTicketItem;

/** @deprecated Use buildProfileTicketItems */
export const buildProfileUpcomingItems = buildProfileTicketItems;

/** @deprecated Use filterProfileTicketItems */
export const filterProfileUpcomingItems = filterProfileTicketItems;
