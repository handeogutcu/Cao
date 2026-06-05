import { Text, View } from 'react-native';

import { QRCodeDisplay } from '@/components';
import { copy, formatCopy } from '@/constants/copy';
import type { MockEvent, MockTicket } from '@/types/models';
import { getScanStatusLabel } from '@/utils/ticketDisplay';

import { ticketDetailStyles } from './ticketDetailStyles';

type TicketQrSectionProps = {
  showQr: boolean;
  qrMessage: string;
  ticket: MockTicket;
  event: MockEvent;
};

export function TicketQrSection({ showQr, qrMessage, ticket, event }: TicketQrSectionProps) {
  if (showQr) {
    return (
      <View style={ticketDetailStyles.qrSection}>
        <Text style={ticketDetailStyles.qrInstruction}>{copy.tickets.detail.showQrAtEntrance}</Text>
        <QRCodeDisplay
          refreshIntervalSeconds={event.qrRefreshIntervalSeconds}
          value={JSON.stringify({
            ticketId: ticket.id,
            qrToken: ticket.qrToken,
            expiresAt: ticket.qrTokenExpiresAt,
          })}
        />
        <Text style={ticketDetailStyles.scanStatus}>{getScanStatusLabel(ticket)}</Text>
        <Text style={ticketDetailStyles.audit}>
          {formatCopy(copy.tickets.detail.scans, {
            scanCount: ticket.scanCount,
            maxScanCount: ticket.maxScanCount,
          })}
        </Text>
      </View>
    );
  }

  return (
    <View style={ticketDetailStyles.qrDisabled}>
      <Text style={ticketDetailStyles.qrDisabledText}>{qrMessage}</Text>
    </View>
  );
}
