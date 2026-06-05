import { Text, View } from 'react-native';

import { copy, formatCopy } from '@/constants/copy';
import type { MockEvent, MockTicket } from '@/types/models';

import { ticketDetailStyles } from './ticketDetailStyles';

type TicketEntryInstructionsProps = {
  ticket: MockTicket;
  event: MockEvent;
};

export function TicketEntryInstructions({ ticket, event }: TicketEntryInstructionsProps) {
  return (
    <View style={ticketDetailStyles.infoGrid}>
      <Text style={ticketDetailStyles.securityLine}>
        {copy.tickets.detail.qrToken}: {ticket.qrToken}
      </Text>
      <Text style={ticketDetailStyles.securityLine}>
        {copy.tickets.detail.qrExpires}: {new Date(ticket.qrTokenExpiresAt).toLocaleString()}
      </Text>
      <Text style={ticketDetailStyles.securityLine}>
        {formatCopy(copy.tickets.detail.scans, {
          scanCount: ticket.scanCount,
          maxScanCount: ticket.maxScanCount,
        })}
      </Text>
      {ticket.checkedInAt ? (
        <Text style={ticketDetailStyles.securityLine}>
          {copy.tickets.detail.scanCheckedIn}: {new Date(ticket.checkedInAt).toLocaleString()}
        </Text>
      ) : null}
      {ticket.scannedByHostId ? (
        <Text style={ticketDetailStyles.securityLine}>Host: {ticket.scannedByHostId}</Text>
      ) : null}
      <Text style={ticketDetailStyles.securityLine}>
        {copy.tickets.detail.reEntryAllowed}: {event.reEntryAllowed ? 'Yes' : 'No'}
      </Text>
      {ticket.reEntryToken ? (
        <Text style={ticketDetailStyles.securityLine}>
          {copy.tickets.detail.reEntryToken}: {ticket.reEntryToken}
        </Text>
      ) : null}
    </View>
  );
}
