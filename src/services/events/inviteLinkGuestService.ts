import { createTicket } from '@/services/ticketService';
import {
  useInviteLinkGuestStore,
  type InviteLinkGuestRecord,
} from '@/store/inviteLinkGuestStore';
import { GuestRsvpStatus } from '@/types/enums';
import type { MockGuestRsvp } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';
import { shouldCreateTicketOnJoin } from '@/utils/eventAccessFlow';

import { createMockInviteLinkGuestRsvp, getMockGuestList } from './eventMockFallback';
import { getEventById } from './eventReadService';

export function mapInviteLinkGuestStatus(
  status: InviteLinkGuestRecord['status'],
): GuestRsvpStatus {
  switch (status) {
    case 'approved':
      return GuestRsvpStatus.Approved;
    case 'rejected':
      return GuestRsvpStatus.Rejected;
    case 'pending':
    default:
      return GuestRsvpStatus.Pending;
  }
}

export function getInviteLinkGuestRsvpStatus(eventId: string): GuestRsvpStatus | null {
  const guest = useInviteLinkGuestStore.getState().getGuestForEvent(eventId);
  if (!guest) {
    return null;
  }

  return mapInviteLinkGuestStatus(guest.status);
}

export async function registerInviteLinkGuest(
  eventId: string,
  displayName: string,
): Promise<
  ServiceResult<{
    rsvp: MockGuestRsvp;
    confirmationMode: 'pending' | 'confirmed';
  }>
> {
  const trimmedName = displayName.trim();
  if (!eventId || !trimmedName) {
    return fail(ServiceErrorCode.Validation, 'Event id and display name are required.');
  }

  const eventResult = await getEventById(eventId);
  if (eventResult.error || !eventResult.data) {
    return fail(
      eventResult.error?.code ?? ServiceErrorCode.NotFound,
      eventResult.error?.message ?? 'Event not found.',
    );
  }

  const existingGuest = useInviteLinkGuestStore.getState().getGuestForEvent(eventId);
  if (existingGuest) {
    const existingRsvp = getMockGuestList(eventId).find(
      (entry) => entry.id === existingGuest.rsvpId,
    );
    if (existingRsvp) {
      return ok({
        rsvp: existingRsvp,
        confirmationMode:
          existingRsvp.status === GuestRsvpStatus.Pending ? 'pending' : 'confirmed',
      });
    }
  }

  const rsvp = createMockInviteLinkGuestRsvp(eventResult.data, trimmedName);
  const guestStatus: InviteLinkGuestRecord['status'] =
    rsvp.status === GuestRsvpStatus.Pending ? 'pending' : 'approved';

  await useInviteLinkGuestStore.getState().saveGuest({
    guestId: rsvp.guest.id,
    eventId,
    displayName: trimmedName,
    rsvpId: rsvp.id,
    status: guestStatus,
  });

  if (shouldCreateTicketOnJoin(eventResult.data)) {
    await createTicket(eventId, rsvp.guest.id);
  }

  return ok({
    rsvp,
    confirmationMode: eventResult.data.approvalRequired ? 'pending' : 'confirmed',
  });
}