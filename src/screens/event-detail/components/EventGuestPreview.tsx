import { Text, View } from 'react-native';

import { AvatarGroup } from '@/components';
import { copy } from '@/constants/copy';

import { eventDetailStyles } from './eventDetailStyles';

type EventGuestPreviewProps = {
  avatars: string[];
};

export function EventGuestPreview({ avatars }: EventGuestPreviewProps) {
  return (
    <View style={eventDetailStyles.block}>
      <Text style={eventDetailStyles.sectionLabel}>{copy.eventDetail.sections.guestsGoing}</Text>
      <AvatarGroup avatars={avatars} />
    </View>
  );
}
