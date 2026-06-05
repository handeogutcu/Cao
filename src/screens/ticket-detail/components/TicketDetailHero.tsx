import { Text, View } from 'react-native';

import type { MockEvent } from '@/types/models';
import { formatEventCardHost, formatEventCardLocationTime } from '@/utils/formatEvent';

import { ticketDetailStyles } from './ticketDetailStyles';

type TicketDetailHeroProps = {
  event: MockEvent;
  schedule: string;
};

export function TicketDetailHero({ event, schedule }: TicketDetailHeroProps) {
  return (
    <View style={ticketDetailStyles.metaStack}>
      <Text style={ticketDetailStyles.title}>{event.title}</Text>
      <Text style={ticketDetailStyles.meta}>{schedule}</Text>
      <Text style={ticketDetailStyles.meta}>{formatEventCardLocationTime(event)}</Text>
      <Text style={ticketDetailStyles.meta}>{formatEventCardHost(event)}</Text>
    </View>
  );
}
