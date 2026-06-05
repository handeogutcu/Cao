import { format, parseISO } from 'date-fns';

import { mockCurrentUser } from '@/data/mockUsers';
import { BlacklistStatus } from '@/types/enums';
import type {
  DbEvent,
  DbEventGuest,
  DbNotification,
  DbTicket,
  DbUser,
} from '@/types/database';
import type { MockEvent, MockGuestRsvp, MockTicket, MockUser, WalletNotification } from '@/types/models';

const DEFAULT_COVER =
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&h=800&fit=crop';

export function mapDbUserToMockUser(row: DbUser): MockUser {
  return {
    id: row.id,
    displayName: row.full_name,
    avatarUrl: row.avatar_url ?? mockCurrentUser.avatarUrl,
    role: row.role,
    bio: row.bio ?? '',
    city: row.city ?? '',
    verified: row.verified,
    rating: row.rating,
    reputationScore: Math.round(row.rating * 18),
    trustScore: row.trust_score,
    reportsCount: 0,
    blacklistStatus: BlacklistStatus.None,
    eventsJoined: 0,
    eventsHosted: 0,
    friendsCount: 0,
    ticketsCount: 0,
  };
}

export function mapDbEventToMockEvent(row: DbEvent, host: MockUser): MockEvent {
  const start = parseISO(row.start_datetime);
  const end = parseISO(row.end_datetime);

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    eventType: row.event_type,
    coverImage: row.cover_image_url ?? DEFAULT_COVER,
    city: row.city,
    locationName: row.location_name,
    address: row.address,
    latitude: row.latitude ?? 0,
    longitude: row.longitude ?? 0,
    addressHidden: row.address_hidden,
    addressUnlocked: row.address_unlocked,
    autoUnlockHoursBefore: row.auto_unlock_hours_before,
    addressManuallyUnlocked: row.address_unlocked,
    date: format(start, 'yyyy-MM-dd'),
    startTime: format(start, 'HH:mm'),
    endTime: format(end, 'HH:mm'),
    host,
    hostVerified: host.verified,
    hostRating: host.rating,
    price: row.price,
    currency: row.currency,
    capacity: row.capacity,
    goingCount: row.going_count,
    tags: row.tags ?? [],
    approvalRequired: row.approval_required,
    visibility: row.visibility,
    status: row.status,
    dressCode: row.dress_code ?? '',
    ageLimit: row.age_limit ?? 18,
    guestAvatars: [],
    reEntryAllowed: row.re_entry_allowed,
    qrRefreshIntervalSeconds: row.qr_refresh_interval_seconds ?? 60,
    maxScanCountPerTicket: row.max_scan_count_per_ticket ?? 1,
  };
}

export function mapDbTicketToMockTicket(row: DbTicket): MockTicket {
  return {
    id: row.id,
    eventId: row.event_id,
    guestId: row.user_id,
    status: row.status,
    scanCount: row.scan_count,
    maxScanCount: row.max_scan_count,
    lastScannedAt: row.checked_in_at,
    scannedByHostId: null,
    qrToken: row.qr_token ?? row.ticket_code ?? '',
    qrTokenExpiresAt: row.qr_token_expires_at ?? row.created_at,
    reEntryToken: row.re_entry_token,
    qrDisabled: row.qr_disabled,
    issuedAt: row.created_at,
    checkedInAt: row.checked_in_at,
  };
}

export function mapDbGuestToMockGuestRsvp(
  row: DbEventGuest,
  guest: MockUser,
): MockGuestRsvp {
  return {
    id: row.id,
    eventId: row.event_id,
    guest,
    status: row.approval_status ?? row.rsvp_status,
    requestedAt: row.requested_at ?? row.created_at,
    guestTier: row.guest_tier ?? undefined,
  };
}

export function mapDbNotificationToWalletNotification(row: DbNotification): WalletNotification {
  return {
    id: row.id,
    ticketId: row.ticket_id ?? '',
    type: row.type,
    title: row.title,
    body: row.body,
    read: row.read,
    createdAt: row.created_at,
  };
}
