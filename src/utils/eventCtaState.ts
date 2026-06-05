import { copy } from '@/constants/copy';
import type { MockEvent, MockTicket } from '@/types/models';
import { GuestRsvpStatus } from '@/types/enums';
import {
  isEventAtCapacity,
  isInviteOnlyEvent,
  resolveGuestAccessState,
  type GuestAccessState,
} from '@/utils/eventAccessFlow';

export type EventCtaVariant =
  | 'view_ticket'
  | 'pending_approval'
  | 'request_rejected'
  | 'join_waitlist'
  | 'request_access'
  | 'enter_invite_code'
  | 'expired';

export interface EventCtaState {
  variant: EventCtaVariant;
  label: string;
  disabled: boolean;
  ticketId: string | null;
  accessState: GuestAccessState;
}

function getCtaLabel(variant: EventCtaVariant, event: MockEvent): string {
  switch (variant) {
    case 'view_ticket':
      return copy.eventDetail.cta.viewTicket;
    case 'pending_approval':
      return copy.eventDetail.cta.pendingApproval;
    case 'request_rejected':
      return copy.eventDetail.cta.requestRejected;
    case 'join_waitlist':
      return copy.eventDetail.cta.joinWaitlist;
    case 'request_access':
      if (isInviteOnlyEvent(event) && !event.approvalRequired) {
        return copy.eventDetail.cta.join;
      }
      return isInviteOnlyEvent(event)
        ? copy.eventDetail.cta.requestInvite
        : copy.eventDetail.cta.requestAccess;
    case 'enter_invite_code':
      return copy.eventDetail.inviteCode.enter;
    case 'expired':
      return copy.eventDetail.cta.expired;
    default:
      return copy.eventDetail.cta.requestAccess;
  }
}

export function resolveEventCtaState(
  event: MockEvent,
  rsvpStatus: GuestRsvpStatus | null,
  ticket: MockTicket | null,
  hasInviteAccess = true,
): EventCtaState {
  const accessState = resolveGuestAccessState({
    event,
    rsvpStatus,
    ticket,
  });

  if (accessState === 'not_requested' && isEventAtCapacity(event)) {
    return {
      variant: 'join_waitlist',
      label: getCtaLabel('join_waitlist', event),
      disabled: false,
      ticketId: null,
      accessState,
    };
  }

  switch (accessState) {
    case 'checked_in':
    case 'approved_ticket_ready':
      return {
        variant: 'view_ticket',
        label: getCtaLabel('view_ticket', event),
        disabled: !ticket?.id,
        ticketId: ticket?.id ?? null,
        accessState,
      };
    case 'pending_approval':
      return {
        variant: 'pending_approval',
        label: getCtaLabel('pending_approval', event),
        disabled: true,
        ticketId: null,
        accessState,
      };
    case 'rejected':
      return {
        variant: 'request_rejected',
        label: getCtaLabel('request_rejected', event),
        disabled: true,
        ticketId: null,
        accessState,
      };
    case 'expired':
      return {
        variant: 'expired',
        label: getCtaLabel('expired', event),
        disabled: true,
        ticketId: null,
        accessState,
      };
    case 'not_requested':
    default:
      if (isInviteOnlyEvent(event) && !hasInviteAccess) {
        return {
          variant: 'enter_invite_code',
          label: getCtaLabel('enter_invite_code', event),
          disabled: false,
          ticketId: null,
          accessState: 'not_requested',
        };
      }

      return {
        variant: 'request_access',
        label: getCtaLabel('request_access', event),
        disabled: false,
        ticketId: null,
        accessState: 'not_requested',
      };
  }
}
