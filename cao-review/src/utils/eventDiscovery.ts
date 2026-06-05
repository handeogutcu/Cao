import { getRsvpStatusForEvent } from '@/data/mockTickets';
import { EventType, GuestRsvpStatus } from '@/types/enums';
import type { MockEvent } from '@/types/models';

export type EventDiscoveryContext = {
  userId?: string | null;
};

export function isInviteOnlyEvent(event: MockEvent): boolean {
  return event.eventType === EventType.InviteOnly;
}

export function canAccessInviteOnlyEvent(
  event: MockEvent,
  context: EventDiscoveryContext = {},
): boolean {
  const userId = context.userId;
  if (!userId) {
    return false;
  }

  if (event.host.id === userId) {
    return true;
  }

  if (event.coHostIds?.includes(userId)) {
    return true;
  }

  if (event.invitedUserIds?.includes(userId)) {
    return true;
  }

  const rsvpStatus = getRsvpStatusForEvent(event.id, userId);
  return (
    rsvpStatus === GuestRsvpStatus.Approved || rsvpStatus === GuestRsvpStatus.CheckedIn
  );
}

export function isPubliclyDiscoverable(
  event: MockEvent,
  context: EventDiscoveryContext = {},
): boolean {
  if (!isInviteOnlyEvent(event)) {
    return true;
  }

  const userId = context.userId;
  if (!userId) {
    return false;
  }

  // Hosts manage invite-only events from Host Dashboard, not public discovery feeds.
  if (event.host.id === userId) {
    return false;
  }

  return canAccessInviteOnlyEvent(event, context);
}

export function filterDiscoverableEvents(
  events: MockEvent[],
  context: EventDiscoveryContext = {},
): MockEvent[] {
  return events.filter((event) => isPubliclyDiscoverable(event, context));
}
