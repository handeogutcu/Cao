import { Text, View } from 'react-native';

import { copy } from '@/constants/copy';
import { TicketStatus } from '@/types/enums';
import type { MockEvent, MockTicket } from '@/types/models';
import { getApprovalStatusLabel, getLocationStatusLabel } from '@/utils/ticketDisplay';

import { ticketDetailStyles } from './ticketDetailStyles';

const TICKET_STATUS_LABELS: Record<TicketStatus, string> = {
  [TicketStatus.Pending]: copy.tickets.status.pending,
  [TicketStatus.Approved]: copy.tickets.status.approved,
  [TicketStatus.Rejected]: copy.tickets.status.rejected,
  [TicketStatus.CheckedIn]: copy.tickets.status.checkedIn,
  [TicketStatus.Expired]: copy.tickets.status.expired,
  [TicketStatus.Cancelled]: copy.tickets.status.cancelled,
};

type TicketStatusSectionProps = {
  ticket: MockTicket;
  event: MockEvent;
  addressVisible: boolean;
};

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={ticketDetailStyles.infoRow}>
      <Text style={ticketDetailStyles.infoLabel}>{label}</Text>
      <Text style={ticketDetailStyles.infoValue}>{value}</Text>
    </View>
  );
}

export function TicketStatusSection({ ticket, event, addressVisible }: TicketStatusSectionProps) {
  return (
    <View style={ticketDetailStyles.infoGrid}>
      <InfoRow
        label={copy.tickets.detail.locationStatusLabel}
        value={getLocationStatusLabel(event, addressVisible)}
      />
      <InfoRow
        label={copy.tickets.detail.approvalStatusLabel}
        value={getApprovalStatusLabel(ticket)}
      />
      <InfoRow
        label={copy.tickets.detail.ticketStatusLabel}
        value={TICKET_STATUS_LABELS[ticket.status]}
      />
    </View>
  );
}
