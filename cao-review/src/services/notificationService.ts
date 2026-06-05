import { getRsvpStatusForEvent as getMockRsvpStatusForEvent } from '@/data/mockTickets';
import { isSupabaseConfigured } from '@/services/mockMode';
import {
  getMockSavedEventIdsState,
  getMockWalletNotificationsState,
  setMockWalletNotificationsState,
} from '@/services/mockState';
import { mapDbNotificationToWalletNotification } from '@/services/mappers/dbMappers';
import { getSupabaseClient, mapSupabaseError } from '@/services/supabase';
import { GuestRsvpStatus, TicketStatus, WalletNotificationType } from '@/types/enums';
import type { DbNotification } from '@/types/database';
import type { WalletNotification } from '@/types/models';
import { fail, ok, ServiceErrorCode, type ServiceResult } from '@/types/service';

export async function getNotifications(
  userId: string,
): Promise<ServiceResult<WalletNotification[]>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  if (!isSupabaseConfigured()) {
    return ok(getMockWalletNotificationsState());
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok((data ?? []).map((row) => mapDbNotificationToWalletNotification(row as unknown as DbNotification)));
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function markRead(notificationId: string): Promise<ServiceResult<{ updated: boolean }>> {
  if (!notificationId) {
    return fail(ServiceErrorCode.Validation, 'Notification id is required.');
  }

  if (!isSupabaseConfigured()) {
    const next = getMockWalletNotificationsState().map((notification) =>
      notification.id === notificationId ? { ...notification, read: true } : notification,
    );
    setMockWalletNotificationsState(next);
    return ok({ updated: true });
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client
      .from('notifications')
      .update({ read: true })
      .eq('id', notificationId);

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok({ updated: true });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function markAllRead(userId: string): Promise<ServiceResult<{ updated: boolean }>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  if (!isSupabaseConfigured()) {
    const next = getMockWalletNotificationsState().map((notification) => ({
      ...notification,
      read: true,
    }));
    setMockWalletNotificationsState(next);
    return ok({ updated: true });
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client
      .from('notifications')
      .update({ read: true })
      .eq('user_id', userId);

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok({ updated: true });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function createDemoNotification(
  userId: string,
  payload: Pick<WalletNotification, 'ticketId' | 'type' | 'title' | 'body'>,
): Promise<ServiceResult<WalletNotification>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  const notification: WalletNotification = {
    id: `wn-demo-${Date.now()}`,
    ticketId: payload.ticketId,
    type: payload.type,
    title: payload.title,
    body: payload.body,
    read: false,
    createdAt: new Date().toISOString(),
  };

  if (!isSupabaseConfigured()) {
    setMockWalletNotificationsState([notification, ...getMockWalletNotificationsState()]);
    return ok(notification);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('notifications')
      .insert({
        user_id: userId,
        ticket_id: payload.ticketId,
        type: payload.type,
        title: payload.title,
        body: payload.body,
        read: false,
      })
      .select('*')
      .single();

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok(mapDbNotificationToWalletNotification(data as unknown as DbNotification));
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getRsvpStatusForEvent(
  eventId: string,
  userId: string,
): Promise<ServiceResult<GuestRsvpStatus | null>> {
  if (!eventId || !userId) {
    return fail(ServiceErrorCode.Validation, 'Event id and user id are required.');
  }

  if (!isSupabaseConfigured()) {
    return ok(getMockRsvpStatusForEvent(eventId, userId));
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('event_guests')
      .select('approval_status, rsvp_status')
      .eq('event_id', eventId)
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    if (!data) {
      const ticketResult = await client
        .from('tickets')
        .select('status')
        .eq('event_id', eventId)
        .eq('user_id', userId)
        .maybeSingle();

      if (ticketResult.error || !ticketResult.data) {
        return ok(null);
      }

      const status = ticketResult.data.status as TicketStatus;
      switch (status) {
        case TicketStatus.Pending:
          return ok(GuestRsvpStatus.Pending);
        case TicketStatus.Approved:
        case TicketStatus.CheckedIn:
          return ok(GuestRsvpStatus.Approved);
        case TicketStatus.Rejected:
          return ok(GuestRsvpStatus.Rejected);
        default:
          return ok(null);
      }
    }

    const row = data as { approval_status: GuestRsvpStatus; rsvp_status: GuestRsvpStatus };
    return ok(row.approval_status ?? row.rsvp_status);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export { WalletNotificationType };
