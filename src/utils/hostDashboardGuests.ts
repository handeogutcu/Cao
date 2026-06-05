import { isPast, parseISO } from 'date-fns';

import type { GuestRsvpsByStatus } from '@/hooks/useHostDashboard';
import { EventStatus, GuestRsvpStatus } from '@/types/enums';
import type { MockEvent, MockGuestRsvp } from '@/types/models';

function filterByEventIds(guests: MockGuestRsvp[], eventIds: Set<string>) {
  return guests.filter((guest) => eventIds.has(guest.eventId));
}

export function categorizeHostedEvents(hostedEvents: MockEvent[]) {
  const active = hostedEvents.filter(
    (event) =>
      event.status === EventStatus.Live ||
      (event.status === EventStatus.Published && !isPast(parseISO(event.date))),
  );
  const completed = hostedEvents.filter(
    (event) =>
      event.status === EventStatus.Ended ||
      event.status === EventStatus.Cancelled ||
      (isPast(parseISO(event.date)) && event.status !== EventStatus.Draft),
  );

  return { active, completed };
}

export function buildHostDashboardGuestSections(
  hostedEvents: MockEvent[],
  guestRsvpsByStatus: GuestRsvpsByStatus,
) {
  const { active, completed } = categorizeHostedEvents(hostedEvents);
  const activeEventIds = new Set(active.map((event) => event.id));
  const completedEventIds = new Set(completed.map((event) => event.id));

  const approvedGuests = filterByEventIds(
    guestRsvpsByStatus[GuestRsvpStatus.Approved],
    activeEventIds,
  );

  const pastEventGuests = [
    ...filterByEventIds(guestRsvpsByStatus[GuestRsvpStatus.Approved], completedEventIds),
    ...filterByEventIds(guestRsvpsByStatus[GuestRsvpStatus.CheckedIn], completedEventIds),
  ];

  return {
    approvedGuests,
    pastEventGuests,
  };
}
