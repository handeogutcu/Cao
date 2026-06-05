import { EventType, GuestRsvpStatus, TicketStatus } from '@/types/enums';
import type { MockEvent, MockTicket } from '@/types/models';

export type GuestAccessState =
  | 'not_requested'
  | 'pending_approval'
  | 'approved_ticket_ready'
  | 'rejected'
  | 'checked_in'
  | 'expired';

export type GuestAccessContext = {
  event: MockEvent;
  rsvpStatus: GuestRsvpStatus | null;
  ticket: MockTicket | null;
};

export function eventRequiresApproval(_event: MockEvent): boolean {
  return true;
}

export function isInviteOnlyEvent(event: MockEvent): boolean {
  return event.eventType === EventType.InviteOnly;
}

export function hasApprovedTicket(ticket: MockTicket | null): boolean {
  return (
    ticket != null &&
    (ticket.status === TicketStatus.Approved || ticket.status === TicketStatus.CheckedIn)
  );
}

export function isGuestApproved(rsvpStatus: GuestRsvpStatus | null): boolean {
  return rsvpStatus === GuestRsvpStatus.Approved || rsvpStatus === GuestRsvpStatus.CheckedIn;
}

export function resolveGuestAccessState(context: GuestAccessContext): GuestAccessState {
  const { rsvpStatus, ticket } = context;

  if (ticket?.status === TicketStatus.CheckedIn) {
    return 'checked_in';
  }

  if (
    ticket?.status === TicketStatus.Expired ||
    ticket?.status === TicketStatus.Cancelled ||
    ticket?.status === TicketStatus.Rejected
  ) {
    return 'expired';
  }

  if (hasApprovedTicket(ticket)) {
    return 'approved_ticket_ready';
  }

  if (rsvpStatus === GuestRsvpStatus.Rejected) {
    return 'rejected';
  }

  if (rsvpStatus === GuestRsvpStatus.Pending || ticket?.status === TicketStatus.Pending) {
    return 'pending_approval';
  }

  if (isGuestApproved(rsvpStatus)) {
    return 'approved_ticket_ready';
  }

  return 'not_requested';
}

export function canIssueTicket(context: GuestAccessContext): boolean {
  const { rsvpStatus, ticket } = context;

  if (hasApprovedTicket(ticket)) {
    return false;
  }

  return isGuestApproved(rsvpStatus);
}

/** Auto-join events issue a ticket immediately on join; approval-gated events wait for host review. */
export function shouldCreateTicketOnJoin(event: MockEvent): boolean {
  return !event.approvalRequired;
}

/** Approved guests receive a ticket immediately after host approval. */
export function shouldCreateTicketOnApproval(_event: MockEvent): boolean {
  return true;
}

export function isEventAtCapacity(event: MockEvent): boolean {
  return event.goingCount >= event.capacity;
}
