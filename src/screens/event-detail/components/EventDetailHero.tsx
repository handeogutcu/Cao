import { Text, View } from 'react-native';

import { ApprovalNotice, DetailActionBar, EventTypeBadge } from '@/components';
import { copy } from '@/constants/copy';
import { getEventCategoryLabel } from '@/constants/eventCategories';
import { textStyles } from '@/constants/theme';
import { EventType } from '@/types/enums';
import type { MockEvent } from '@/types/models';
import { formatEventCardHost, formatEventCardLocationTime } from '@/utils/formatEvent';

import { eventDetailStyles } from './eventDetailStyles';

type EventDetailHeroProps = {
  event: MockEvent;
  onShare: () => void;
};

export function EventDetailHero({ event, onShare }: EventDetailHeroProps) {
  return (
    <>
      <View style={eventDetailStyles.titleRow}>
        <Text style={[textStyles.titleXL, eventDetailStyles.title]}>{event.title}</Text>
        <EventTypeBadge eventType={event.eventType} />
      </View>
      <Text style={eventDetailStyles.meta}>{getEventCategoryLabel(event.category)}</Text>
      <Text style={eventDetailStyles.meta}>{formatEventCardLocationTime(event)}</Text>
      <Text style={eventDetailStyles.meta}>{formatEventCardHost(event)}</Text>
      <DetailActionBar eventId={event.id} eventTitle={event.title} onShare={onShare} />
      {event.eventType === EventType.InviteOnly ? (
        <ApprovalNotice
          message={
            event.approvalRequired
              ? copy.eventDetail.inviteOnlyApprovalNotice
              : copy.eventDetail.inviteOnlyNoApprovalNotice
          }
          style={eventDetailStyles.block}
        />
      ) : event.approvalRequired ? (
        <ApprovalNotice style={eventDetailStyles.block} />
      ) : null}
    </>
  );
}
