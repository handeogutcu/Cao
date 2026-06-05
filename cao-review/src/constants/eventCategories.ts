import { copy } from '@/constants/copy';
import { EventCategory } from '@/types/enums';

export type EventCategoryMeta = {
  id: EventCategory;
  label: string;
  icon: string;
};

export const EVENT_CATEGORIES: readonly EventCategoryMeta[] = [
  { id: EventCategory.HouseParty, label: copy.categories.houseParty, icon: 'home' },
  { id: EventCategory.VillaParty, label: copy.categories.villaParty, icon: 'villa' },
  { id: EventCategory.YachtParty, label: copy.categories.yachtParty, icon: 'yacht' },
  { id: EventCategory.BeachEvent, label: copy.categories.beachEvent, icon: 'beach' },
  { id: EventCategory.RooftopParty, label: copy.categories.rooftopParty, icon: 'rooftop' },
  { id: EventCategory.PrivateDinner, label: copy.categories.privateDinner, icon: 'dinner' },
  { id: EventCategory.ConcertAfterparty, label: copy.categories.concertAfterparty, icon: 'music' },
  { id: EventCategory.Networking, label: copy.categories.networking, icon: 'network' },
] as const;

export const EVENT_CATEGORY_IDS = EVENT_CATEGORIES.map((category) => category.id);

export const HOME_FEED_CATEGORY_SECTIONS = [
  { category: EventCategory.VillaParty, title: copy.homeFeed.sections.villaParties },
  { category: EventCategory.YachtParty, title: copy.homeFeed.sections.yachtParties },
  { category: EventCategory.BeachEvent, title: copy.homeFeed.sections.beachEvents },
  { category: EventCategory.RooftopParty, title: copy.homeFeed.sections.rooftopParties },
  { category: EventCategory.ConcertAfterparty, title: copy.homeFeed.sections.concertsAfterparties },
  { category: EventCategory.Networking, title: copy.homeFeed.sections.networkingNights },
] as const;

export function getEventCategoryLabel(id: EventCategory): string {
  const match = EVENT_CATEGORIES.find((category) => category.id === id);
  return match?.label ?? id;
}
