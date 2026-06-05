import { copy } from '@/constants/copy';
import type { MockEvent } from '@/types/models';

export type ProfileEventSectionKind = 'upcoming' | 'past' | 'nearYou' | 'hostCta';

export type ProfileEventSection = {
  kind: ProfileEventSectionKind;
  title: string;
  events: MockEvent[];
  seeAllLabel?: string;
  seeAllTarget?: 'myEvents' | 'homeFeed';
};

type ResolveProfileEventSectionInput = {
  upcomingEvents: MockEvent[];
  pastEvents: MockEvent[];
  nearYouEvents: MockEvent[];
};

export function resolveProfileEventSection(
  input: ResolveProfileEventSectionInput,
): ProfileEventSection {
  if (input.upcomingEvents.length > 0) {
    return {
      kind: 'upcoming',
      title: copy.profile.sections.upcoming,
      events: input.upcomingEvents,
      seeAllLabel: copy.profile.myEvents.title,
      seeAllTarget: 'myEvents',
    };
  }

  if (input.pastEvents.length > 0) {
    return {
      kind: 'past',
      title: copy.profile.sections.past,
      events: input.pastEvents,
      seeAllLabel: copy.profile.myEvents.title,
      seeAllTarget: 'myEvents',
    };
  }

  if (input.nearYouEvents.length > 0) {
    return {
      kind: 'nearYou',
      title: copy.homeFeed.sections.nearYou,
      events: input.nearYouEvents,
      seeAllLabel: copy.common.exploreMore,
      seeAllTarget: 'homeFeed',
    };
  }

  return {
    kind: 'hostCta',
    title: copy.profile.myEvents.title,
    events: [],
  };
}
