import { copy } from '@/constants/copy';
import { EventType, GuestRsvpStatus, TicketStatus } from '@/types/enums';
import type { MockEvent, MockTicket } from '@/types/models';

export type EventCtaVariant =
  | 'view_ticket'
  | 'pending_approval'
  | 'request_rejected'
  | 'join_waitlist'
  | 'join_event'
  | 'buy_ticket'
  | 'request_to_join';

export interface EventCtaState {
  variant: EventCtaVariant;
  label: string;
  disabled: boolean;
  ticketId: string | null;
}

const CTA_LABELS: Record<EventCtaVariant, string> = {
  view_ticket: copy.eventDetail.cta.viewTicket,
  pending_approval: copy.eventDetail.cta.pendingApproval,
  request_rejected: copy.eventDetail.cta.requestRejected,
  join_waitlist: copy.eventDetail.cta.joinWaitlist,
  join_event: copy.eventDetail.cta.joinEvent,
  buy_ticket: copy.eventDetail.cta.buyTicket,
  request_to_join: copy.eventDetail.cta.requestToJoin,
};

export function resolveEventCtaState(
  event: MockEvent,
  rsvpStatus: GuestRsvpStatus | null,
  ticket: MockTicket | null,
): EventCtaState {
  if (
    ticket &&
    (ticket.status === TicketStatus.Approved || ticket.status === TicketStatus.CheckedIn)
  ) {
    return {
      variant: 'view_ticket',
      label: CTA_LABELS.view_ticket,
      disabled: false,
      ticketId: ticket.id,
    };
  }

  if (rsvpStatus === GuestRsvpStatus.Pending || ticket?.status === TicketStatus.Pending) {
    return {
      variant: 'pending_approval',
      label: CTA_LABELS.pending_approval,
      disabled: true,
      ticketId: null,
    };
  }

  if (rsvpStatus === GuestRsvpStatus.Rejected || ticket?.status === TicketStatus.Rejected) {
    return {
      variant: 'request_rejected',
      label: CTA_LABELS.request_rejected,
      disabled: true,
      ticketId: null,
    };
  }

  if (event.goingCount >= event.capacity) {
    return {
      variant: 'join_waitlist',
      label: CTA_LABELS.join_waitlist,
      disabled: false,
      ticketId: null,
    };
  }

  if (event.eventType === EventType.Paid) {
    return {
      variant: 'buy_ticket',
      label: CTA_LABELS.buy_ticket,
      disabled: false,
      ticketId: null,
    };
  }

  if (event.eventType === EventType.InviteOnly) {
    return {
      variant: 'request_to_join',
      label: copy.eventDetail.cta.requestAccess,
      disabled: false,
      ticketId: null,
    };
  }

  if (event.approvalRequired) {
    return {
      variant: 'request_to_join',
      label: CTA_LABELS.request_to_join,
      disabled: false,
      ticketId: null,
    };
  }

  return {
    variant: 'join_event',
    label: CTA_LABELS.join_event,
    disabled: false,
    ticketId: null,
  };
}
