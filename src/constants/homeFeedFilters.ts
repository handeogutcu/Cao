import { EventCategory, EventType } from '@/types/enums';
import type { MockEvent } from '@/types/models';

import { copy } from '@/constants/copy';

export type HomeFeedQuickFilterId =
  | 'tonight'
  | 'weekend'
  | 'invite_only'
  | 'villa'
  | 'yacht'
  | 'beach'
  | 'rooftop'
  | 'networking';

export type HomeFeedQuickFilter = {
  id: HomeFeedQuickFilterId;
  label: string;
};

export const HOME_FEED_HEADER_FILTERS: readonly HomeFeedQuickFilter[] = [
  { id: 'tonight', label: copy.homeFeed.filters.tonight },
  { id: 'weekend', label: copy.homeFeed.filters.weekend },
  { id: 'invite_only', label: copy.homeFeed.filters.inviteOnly },
] as const;

export const HOME_FEED_QUICK_FILTERS: readonly HomeFeedQuickFilter[] = [
  { id: 'tonight', label: copy.homeFeed.filters.tonight },
  { id: 'weekend', label: copy.homeFeed.filters.thisWeekend },
  { id: 'invite_only', label: copy.homeFeed.filters.inviteOnly },
  { id: 'villa', label: copy.homeFeed.filters.villa },
  { id: 'yacht', label: copy.homeFeed.filters.yacht },
  { id: 'beach', label: copy.homeFeed.filters.beach },
  { id: 'rooftop', label: copy.homeFeed.filters.rooftop },
  { id: 'networking', label: copy.homeFeed.filters.networking },
] as const;

export const HOME_FEED_CITIES = copy.homeFeed.cities;

const TONIGHT_DATE = '2026-05-23';
const WEEKEND_DATES = new Set(['2026-05-22', '2026-05-23', '2026-05-24']);

export function matchesHomeFeedSearch(event: MockEvent, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return true;
  }

  return (
    event.title.toLowerCase().includes(normalized) ||
    event.host.displayName.toLowerCase().includes(normalized) ||
    event.city.toLowerCase().includes(normalized) ||
    event.locationName.toLowerCase().includes(normalized) ||
    event.tags.some((tag) => tag.toLowerCase().includes(normalized))
  );
}

export function matchesHomeFeedQuickFilter(
  event: MockEvent,
  filterId: HomeFeedQuickFilterId | null,
): boolean {
  if (!filterId) {
    return true;
  }

  switch (filterId) {
    case 'tonight':
      return event.date === TONIGHT_DATE;
    case 'weekend':
      return WEEKEND_DATES.has(event.date);
    case 'invite_only':
      return event.eventType === EventType.InviteOnly;
    case 'villa':
      return event.category === EventCategory.VillaParty;
    case 'yacht':
      return event.category === EventCategory.YachtParty;
    case 'beach':
      return event.category === EventCategory.BeachEvent;
    case 'rooftop':
      return event.category === EventCategory.RooftopParty;
    case 'networking':
      return event.category === EventCategory.Networking;
    default:
      return true;
  }
}

export function applyHomeFeedFilters(
  events: MockEvent[],
  query: string,
  filterId: HomeFeedQuickFilterId | null,
): MockEvent[] {
  return events.filter(
    (event) => matchesHomeFeedSearch(event, query) && matchesHomeFeedQuickFilter(event, filterId),
  );
}
