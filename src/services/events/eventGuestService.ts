import { buildEventInviteLink } from '@/constants/brand';
import { isSupabaseConfigured } from '@/services/mockMode';
import {
  getMockEventInviteCode,
  setMockEventInviteCode,
} from '@/services/mockState';
import { createTicket } from '@/services/ticketService';
import { getSupabaseClient } from '@/services/supabase';
import { useInviteAccessStore } from '@/store/inviteAccessStore';
import { useInviteLinkSessionStore } from '@/store/inviteLinkSessionStore';
import { GuestRsvpStatus } from '@/types/enums';
import type { MockGuestRsvp } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';
import { shouldCreateTicketOnApproval, shouldCreateTicketOnJoin } from '@/utils/eventAccessFlow';

import {
  createMockGuestRsvp,
  generateInviteCode,
  getMockGuestList,
  updateMockGuestRsvpStatus,
} from './eventMockFallback';
import { getEventById } from './eventReadService';
import type { InviteLinkResult } from './eventTypes';

export async function requestToJoinEvent(
  eventId: string,
  userId: string,
): Promise<ServiceResult<MockGuestRsvp>> {
  if (!eventId || !userId) {
    return fail(ServiceErrorCode.Validation, 'Event id and user id are required.');
  }

  if (!isSupabaseConfigured()) {
    const eventResult = await getEventById(eventId);
    if (eventResult.error || !eventResult.data) {
      return fail(
        eventResult.error?.code ?? ServiceErrorCode.NotFound,
        eventResult.error?.message ?? 'Event not found.',
      );
    }

    const rsvps = getMockGuestList(eventId);
    const existing = rsvps.find((rsvp) => rsvp.guest.id === userId);

    if (existing) {
      return ok(existing);
    }

    const newRsvp = createMockGuestRsvp(eventResult.data, userId);

    if (shouldCreateTicketOnJoin(eventResult.data)) {
      await createTicket(eventId, userId);
    }

    return ok(newRsvp);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .upsert({ event_id: eventId, user_id: userId, rsvp_status: 'requested' })
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockGuestRsvp);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function approveGuest(guestRsvpId: string): Promise<ServiceResult<MockGuestRsvp>> {
  if (!guestRsvpId) {
    return fail(ServiceErrorCode.Validation, 'Guest RSVP id is required.');
  }

  if (!isSupabaseConfigured()) {
    const result = updateMockGuestRsvpStatus(guestRsvpId, GuestRsvpStatus.Approved);
    if (result.error || !result.data) {
      return result;
    }

    const eventResult = await getEventById(result.data.eventId);
    if (eventResult.data && shouldCreateTicketOnApproval(eventResult.data)) {
      await createTicket(result.data.eventId, result.data.guest.id);
    }

    return result;
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .update({ approval_status: 'approved' })
      .eq('id', guestRsvpId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    const guest = data as unknown as MockGuestRsvp;
    const eventResult = await getEventById(guest.eventId);
    if (eventResult.data && shouldCreateTicketOnApproval(eventResult.data)) {
      await createTicket(guest.eventId, guest.guest.id);
    }
    return ok(guest);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function rejectGuest(guestRsvpId: string): Promise<ServiceResult<MockGuestRsvp>> {
  if (!guestRsvpId) {
    return fail(ServiceErrorCode.Validation, 'Guest RSVP id is required.');
  }

  if (!isSupabaseConfigured()) {
    return updateMockGuestRsvpStatus(guestRsvpId, GuestRsvpStatus.Rejected);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .update({ approval_status: 'rejected' })
      .eq('id', guestRsvpId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockGuestRsvp);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function checkInGuest(guestRsvpId: string): Promise<ServiceResult<MockGuestRsvp>> {
  if (!guestRsvpId) {
    return fail(ServiceErrorCode.Validation, 'Guest RSVP id is required.');
  }

  if (!isSupabaseConfigured()) {
    return updateMockGuestRsvpStatus(guestRsvpId, GuestRsvpStatus.CheckedIn);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .update({ approval_status: GuestRsvpStatus.CheckedIn })
      .eq('id', guestRsvpId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockGuestRsvp);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function restoreGuest(guestRsvpId: string): Promise<ServiceResult<MockGuestRsvp>> {
  if (!guestRsvpId) {
    return fail(ServiceErrorCode.Validation, 'Guest RSVP id is required.');
  }

  if (!isSupabaseConfigured()) {
    return updateMockGuestRsvpStatus(guestRsvpId, GuestRsvpStatus.Pending);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .update({ approval_status: GuestRsvpStatus.Pending })
      .eq('id', guestRsvpId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockGuestRsvp);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getGuestList(
  eventId: string,
  status?: MockGuestRsvp['status'],
): Promise<ServiceResult<MockGuestRsvp[]>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  if (!isSupabaseConfigured()) {
    return ok(getMockGuestList(eventId, status));
  }

  try {
    const client = getSupabaseClient();
    let query = client.from('event_guests').select('*').eq('event_id', eventId);

    if (status) {
      query = query.eq('approval_status', status);
    }

    const { data, error } = await query;
    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok((data ?? []) as unknown as MockGuestRsvp[]);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getEventInviteCode(eventId: string): Promise<ServiceResult<string | null>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  if (!isSupabaseConfigured()) {
    const eventResult = await getEventById(eventId);
    if (eventResult.error || !eventResult.data) {
      return fail(
        eventResult.error?.code ?? ServiceErrorCode.NotFound,
        eventResult.error?.message ?? 'Event not found.',
      );
    }

    const existing = getMockEventInviteCode(eventId);
    if (existing) {
      return ok(existing);
    }

    const generated = generateInviteCode();
    setMockEventInviteCode(eventId, generated);
    return ok(generated);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('invites')
      .select('invite_code')
      .eq('event_id', eventId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok((data?.invite_code as string | undefined) ?? null);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function validateInviteCode(
  eventId: string,
  code: string,
  userId?: string | null,
): Promise<ServiceResult<boolean>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  const trimmedCode = code.trim();
  if (!trimmedCode) {
    return fail(ServiceErrorCode.Validation, 'Invite code is required.');
  }

  if (!isSupabaseConfigured()) {
    const eventResult = await getEventById(eventId);
    if (eventResult.error || !eventResult.data) {
      return fail(
        eventResult.error?.code ?? ServiceErrorCode.NotFound,
        eventResult.error?.message ?? 'Event not found.',
      );
    }

    const storedCode = getMockEventInviteCode(eventId);
    if (!storedCode) {
      return ok(false);
    }

    const isValid = storedCode.toUpperCase() === trimmedCode.toUpperCase();
    if (isValid) {
      useInviteLinkSessionStore.getState().unlockEvent(eventId);
      if (userId) {
        useInviteAccessStore.getState().unlockEvent(userId, eventId);
      }
    }

    return ok(isValid);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('invites')
      .select('invite_code, expires_at')
      .eq('event_id', eventId)
      .eq('invite_code', trimmedCode.toUpperCase())
      .limit(1)
      .maybeSingle();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    if (!data) {
      return ok(false);
    }

    const expiresAt = data.expires_at as string | null | undefined;
    if (expiresAt && new Date(expiresAt).getTime() < Date.now()) {
      return ok(false);
    }

    if (userId) {
      useInviteAccessStore.getState().unlockEvent(userId, eventId);
    }

    useInviteLinkSessionStore.getState().unlockEvent(eventId);

    return ok(true);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function createInviteLink(
  eventId: string,
  options?: { maxUses?: number; expiresInHours?: number },
): Promise<ServiceResult<InviteLinkResult>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  const inviteCode = generateInviteCode();
  const expiresAt = new Date(
    Date.now() + (options?.expiresInHours ?? 72) * 60 * 60 * 1000,
  ).toISOString();
  const inviteLink = buildEventInviteLink(eventId, inviteCode);

  if (!isSupabaseConfigured()) {
    setMockEventInviteCode(eventId, inviteCode);
    return ok({ inviteCode, inviteLink, expiresAt });
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client.from('invites').insert({
      event_id: eventId,
      invite_code: inviteCode,
      invite_link: inviteLink,
      max_uses: options?.maxUses ?? null,
      expires_at: expiresAt,
    });

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok({ inviteCode, inviteLink, expiresAt });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function requestAccess(
  eventId: string,
  userId: string,
): Promise<ServiceResult<MockGuestRsvp>> {
  return requestToJoinEvent(eventId, userId);
}

export async function joinEvent(
  eventId: string,
  userId: string,
): Promise<ServiceResult<MockGuestRsvp>> {
  return requestToJoinEvent(eventId, userId);
}
