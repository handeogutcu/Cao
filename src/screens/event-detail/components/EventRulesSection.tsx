import { EventRulesSection as SharedEventRulesSection } from '@/components';

import { eventDetailStyles } from './eventDetailStyles';

type EventRulesSectionProps = {
  dressCode: string;
  ageLimit: number;
  reEntryAllowed: boolean;
};

export function EventRulesSection({ dressCode, ageLimit, reEntryAllowed }: EventRulesSectionProps) {
  return (
    <SharedEventRulesSection
      dressCode={dressCode}
      ageLimit={ageLimit}
      reEntryAllowed={reEntryAllowed}
      style={eventDetailStyles.block}
    />
  );
}
