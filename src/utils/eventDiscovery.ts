import { getRsvpStatusForEvent } from '@/data/mockTickets';
import { useInviteAccessStore } from '@/store/inviteAccessStore';
import { useInviteLinkSessionStore } from '@/store/inviteLinkSessionStore';
import { EventType, GuestRsvpStatus } from '@/types/enums';
import type { MockEvent } from '@/types/models';

export type EventDiscoveryContext = {
  userId?: string | null;
};

export function isInviteOnlyEvent(event: MockEvent): boolean {
  return event.eventType === EventType.InviteOnly;
}

/** Invite-only event with Hide From Feed enabled (MODE 1). */
export function isHiddenFromPublicFeed(event: MockEvent): boolean {
  return isInviteOnlyEvent(event) && event.feedVisible === false;
}

/** Invite-only event discoverable in public feed sections (MODE 2). */
export function isFeedVisibleInviteOnly(event: MockEvent): boolean {
  return isInviteOnlyEvent(event) && event.feedVisible !== false;
}

export function isEventHostOrCoHost(event: MockEvent, userId?: string | null): boolean {
  if (!userId) {
    return false;
  }

  if (event.host.id === userId) {
    return true;
  }

  return Boolean(event.coHostIds?.includes(userId));
}

export function hasInviteCodeAccess(
  event: MockEvent,
  userId?: string | null,
): boolean {
  if (!isInviteOnlyEvent(event)) {
    return true;
  }

  if (!userId) {
    if (useInviteLinkSessionStore.getState().hasUnlocked(event.id)) {
      return true;
    }

    return false;
  }

  if (isEventHostOrCoHost(event, userId)) {
    return true;
  }

  if (event.invitedUserIds?.includes(userId)) {
    return true;
  }

  const rsvpStatus = getRsvpStatusForEvent(event.id, userId);
  if (
    rsvpStatus === GuestRsvpStatus.Pending ||
    rsvpStatus === GuestRsvpStatus.Approved ||
    rsvpStatus === GuestRsvpStatus.CheckedIn
  ) {
    return true;
  }

  return useInviteAccessStore.getState().hasUnlocked(userId, event.id);
}

export function needsInviteCodeToView(
  event: MockEvent,
  userId?: string | null,
): boolean {
  if (!isInviteOnlyEvent(event)) {
    return false;
  }

  if (!isHiddenFromPublicFeed(event)) {
    return false;
  }

  return !hasInviteCodeAccess(event, userId);
}

export function canAccessInviteOnlyEvent(
  event: MockEvent,
  context: EventDiscoveryContext = {},
): boolean {
  return hasInviteCodeAccess(event, context.userId);
}

/**
 * Public discovery surfaces: Home feed, search, map browse, category rows, Near You.
 *
 * MODE 1 (invite-only + hidden): never public — even for approved guests.
 * MODE 2 (invite-only + visible on feed): discoverable teaser; guests need an
 *    invite code before they can request access (no open requests).
 * Public events: always discoverable.
 */
export function isPubliclyDiscoverable(
  event: MockEvent,
  context: EventDiscoveryContext = {},
): boolean {
  if (!isInviteOnlyEvent(event)) {
    return true;
  }

  if (isHiddenFromPublicFeed(event)) {
    return false;
  }

  if (context.userId && event.host.id === context.userId) {
    return false;
  }

  return true;
}

/** Private surfaces: tickets, profile upcoming/past, host tools. */
export function canAccessPrivateEvent(
  event: MockEvent,
  context: EventDiscoveryContext = {},
): boolean {
  if (!isInviteOnlyEvent(event)) {
    return true;
  }

  return canAccessInviteOnlyEvent(event, context);
}

export function filterDiscoverableEvents(
  events: MockEvent[],
  context: EventDiscoveryContext = {},
): MockEvent[] {
  return events.filter((event) => isPubliclyDiscoverable(event, context));
}

/** Home Near You — publicly discoverable events in the selected city only. */
export function isNearYouVisible(
  event: MockEvent,
  context: EventDiscoveryContext = {},
): boolean {
  return isPubliclyDiscoverable(event, context);
}

/**
 * Home category rows — public events, feed-visible invite-only, and hidden
 * invite-only events for invited / approved guests.
 */
export function isHomeCategoryVisible(
  event: MockEvent,
  context: EventDiscoveryContext = {},
): boolean {
  if (!isInviteOnlyEvent(event)) {
    return true;
  }

  if (isFeedVisibleInviteOnly(event)) {
    return true;
  }

  return canAccessInviteOnlyEvent(event, context);
}

function matchesSelectedCity(event: MockEvent, city: string): boolean {
  return event.city.toLowerCase() === city.toLowerCase();
}

export function filterNearYouEvents(
  events: MockEvent[],
  city: string,
  context: EventDiscoveryContext = {},
): MockEvent[] {
  return events.filter(
    (event) => matchesSelectedCity(event, city) && isNearYouVisible(event, context),
  );
}

export function filterHomeCategoryEvents(
  events: MockEvent[],
  category: MockEvent['category'],
  city: string,
  context: EventDiscoveryContext = {},
): MockEvent[] {
  return events.filter(
    (event) =>
      matchesSelectedCity(event, city) &&
      event.category === category &&
      isHomeCategoryVisible(event, context),
  );
}

export function filterPrivateAccessibleEvents(
  events: MockEvent[],
  context: EventDiscoveryContext = {},
): MockEvent[] {
  return events.filter((event) => canAccessPrivateEvent(event, context));
}
