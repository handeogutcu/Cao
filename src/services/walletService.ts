import { Linking, Platform } from 'react-native';

import { getTicketById } from '@/data/mockTickets';
import { computeAddressUnlockTime } from '@/services/eventService';
import { isSupabaseConfigured } from '@/services/mockMode';
import { getMockWalletNotificationsState } from '@/services/mockState';
import { getSupabaseClient } from '@/services/supabase';
import { WalletPassType } from '@/types/enums';
import type { MockEvent, MockTicket, WalletNotification, WalletPlaceholderResponse } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';

export function isAddressVisible(event: MockEvent, ticket: MockTicket | null): boolean {
  if (!event.addressHidden) {
    return true;
  }

  if (event.addressUnlocked || event.addressManuallyUnlocked) {
    return true;
  }

  if (!ticket) {
    return false;
  }

  if (ticket.status !== 'approved' && ticket.status !== 'checked_in') {
    return false;
  }

  const unlockTime = computeAddressUnlockTime(event);
  if (unlockTime) {
    return Date.now() >= unlockTime.getTime();
  }

  return !event.approvalRequired || ticket.status === 'approved' || ticket.status === 'checked_in';
}

export async function openInMaps(
  latitude: number,
  longitude: number,
  address: string,
): Promise<ServiceResult<{ opened: boolean }>> {
  try {
    const encodedAddress = encodeURIComponent(address);
    const url =
      Platform.select({
        ios: `maps:0,0?q=${encodedAddress}@${latitude},${longitude}`,
        android: `geo:${latitude},${longitude}?q=${encodedAddress}`,
        default: `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`,
      }) ?? `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

    const canOpen = await Linking.canOpenURL(url);
    if (!canOpen) {
      return fail(ServiceErrorCode.Network, 'Unable to open maps on this device.');
    }

    await Linking.openURL(url);
    return ok({ opened: true });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getWalletNotifications(
  userId: string,
): Promise<ServiceResult<WalletNotification[]>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  if (!isSupabaseConfigured()) {
    const notifications = getMockWalletNotificationsState();
    return ok(notifications);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('wallet_notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok((data ?? []) as unknown as WalletNotification[]);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function createAppleWalletPassPlaceholder(
  ticketId: string,
): Promise<ServiceResult<WalletPlaceholderResponse>> {
  if (!ticketId) {
    return fail(ServiceErrorCode.Validation, 'Ticket id is required.');
  }

  const ticket = getTicketById(ticketId);
  if (!ticket && !isSupabaseConfigured()) {
    return fail(ServiceErrorCode.NotFound, 'Ticket not found.');
  }

  return ok({
    success: false,
    message: 'Apple Wallet pass generation stub',
    passType: WalletPassType.Apple,
    passUrl: null,
  });
}

export async function createGoogleWalletPassPlaceholder(
  ticketId: string,
): Promise<ServiceResult<WalletPlaceholderResponse>> {
  if (!ticketId) {
    return fail(ServiceErrorCode.Validation, 'Ticket id is required.');
  }

  const ticket = getTicketById(ticketId);
  if (!ticket && !isSupabaseConfigured()) {
    return fail(ServiceErrorCode.NotFound, 'Ticket not found.');
  }

  return ok({
    success: false,
    message: 'Google Wallet pass generation stub',
    passType: WalletPassType.Google,
    passUrl: null,
  });
}

export async function updateWalletPassStatusPlaceholder(
  ticketId: string,
  status: MockTicket['status'],
): Promise<ServiceResult<WalletPlaceholderResponse>> {
  if (!ticketId) {
    return fail(ServiceErrorCode.Validation, 'Ticket id is required.');
  }

  return ok({
    success: false,
    message: `Pass update stub (${status})`,
    passType: WalletPassType.Apple,
    passUrl: null,
  });
}

export async function sendWalletNotificationPlaceholder(
  ticketId: string,
  type: WalletNotification['type'],
): Promise<ServiceResult<WalletPlaceholderResponse>> {
  if (!ticketId) {
    return fail(ServiceErrorCode.Validation, 'Ticket id is required.');
  }

  return ok({
    success: false,
    message: `Push notification stub (${type})`,
    passType: WalletPassType.Apple,
    passUrl: null,
  });
}
