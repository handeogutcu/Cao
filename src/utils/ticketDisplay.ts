import { copy } from '@/constants/copy';
import { TicketStatus } from '@/types/enums';
import type { MockEvent, MockTicket } from '@/types/models';

export type TicketQrDisplayState =
  | 'visible'
  | 'pending'
  | 'rejected'
  | 'checked_in'
  | 'expired'
  | 'cancelled';

export function groupTicketsBySection(tickets: MockTicket[]) {
  const approved = tickets.filter((ticket) => ticket.status === TicketStatus.Approved);
  const pending = tickets.filter((ticket) => ticket.status === TicketStatus.Pending);
  const past = tickets.filter((ticket) =>
    (
      [
        TicketStatus.Rejected,
        TicketStatus.CheckedIn,
        TicketStatus.Expired,
        TicketStatus.Cancelled,
      ] as TicketStatus[]
    ).includes(ticket.status),
  );

  return { approved, pending, past };
}

export function hasAnyTickets(sections: ReturnType<typeof groupTicketsBySection>): boolean {
  return sections.approved.length > 0 || sections.pending.length > 0 || sections.past.length > 0;
}

export function getTicketQrDisplayState(ticket: MockTicket): TicketQrDisplayState {
  switch (ticket.status) {
    case TicketStatus.Approved:
      return ticket.qrDisabled ? 'expired' : 'visible';
    case TicketStatus.Pending:
      return 'pending';
    case TicketStatus.Rejected:
      return 'rejected';
    case TicketStatus.CheckedIn:
      return 'checked_in';
    case TicketStatus.Expired:
      return 'expired';
    case TicketStatus.Cancelled:
      return 'cancelled';
    default:
      return 'expired';
  }
}

export function getTicketQrMessage(state: TicketQrDisplayState): string {
  switch (state) {
    case 'visible':
      return copy.tickets.detail.showQrAtEntrance;
    case 'pending':
      return copy.tickets.detail.qrPending;
    case 'rejected':
      return copy.tickets.detail.qrRejected;
    case 'checked_in':
      return copy.tickets.detail.qrCheckedIn;
    case 'expired':
      return copy.tickets.detail.qrExpired;
    case 'cancelled':
      return copy.tickets.detail.qrCancelled;
    default:
      return copy.tickets.detail.qrUnavailable;
  }
}

export function isQrVisible(ticket: MockTicket): boolean {
  return getTicketQrDisplayState(ticket) === 'visible';
}

export function hasQrReadyIndicator(ticket: MockTicket): boolean {
  return ticket.status === TicketStatus.Approved && !ticket.qrDisabled;
}

export function getLocationStatusLabel(
  event: MockEvent,
  addressVisible: boolean,
): string {
  if (!event.addressHidden) {
    return copy.tickets.detail.locationPublic;
  }

  if (addressVisible) {
    return copy.tickets.detail.locationUnlocked;
  }

  return copy.tickets.detail.locationLocked;
}

export function getApprovalStatusLabel(ticket: MockTicket): string {
  switch (ticket.status) {
    case TicketStatus.Pending:
      return copy.tickets.detail.approvalPending;
    case TicketStatus.Approved:
    case TicketStatus.CheckedIn:
      return copy.tickets.detail.approvalApproved;
    case TicketStatus.Rejected:
      return copy.tickets.detail.approvalRejected;
    case TicketStatus.Expired:
      return copy.tickets.detail.approvalExpired;
    case TicketStatus.Cancelled:
      return copy.tickets.detail.approvalCancelled;
    default:
      return copy.tickets.detail.approvalUnknown;
  }
}

export function getScanStatusLabel(ticket: MockTicket): string {
  if (ticket.scanCount === 0) {
    return copy.tickets.detail.scanNotYet;
  }

  if (ticket.checkedInAt) {
    return copy.tickets.detail.scanCheckedIn;
  }

  return copy.tickets.detail.scanPartial;
}
