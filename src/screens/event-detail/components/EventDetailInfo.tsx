import { Text } from 'react-native';

import { EventTagRow } from '@/components/EventTagRow';
import { copy } from '@/constants/copy';
import { textStyles } from '@/constants/theme';

import { eventDetailStyles } from './eventDetailStyles';

type EventDetailInfoProps = {
  description: string;
  tags: string[];
};

export function EventDetailInfo({ description, tags }: EventDetailInfoProps) {
  return (
    <>
      <Text style={eventDetailStyles.sectionLabel}>{copy.eventDetail.sections.about}</Text>
      <Text style={textStyles.body}>{description}</Text>
      <EventTagRow tags={tags} />
    </>
  );
}
