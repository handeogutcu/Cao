import type { MockGuestRsvp, MockTicket, WalletNotification } from '@/types/models';
import {
  GuestRsvpStatus,
  TicketStatus,
  WalletNotificationType,
} from '@/types/enums';
import { mockCurrentUser, getUserById } from '@/data/mockUsers';

export interface MockRsvp {
  eventId: string;
  guestId: string;
  status: GuestRsvpStatus;
  requestedAt: string;
}

const QR_EXPIRY_FUTURE = '2026-05-23T23:59:59.000Z';
const QR_EXPIRY_PAST = '2026-04-01T12:00:00.000Z';

export const mockTickets: MockTicket[] = [
  {
    id: 'ticket-beach-club',
    eventId: 'event-beach-club',
    guestId: 'user-current',
    status: TicketStatus.Approved,
    scanCount: 0,
    maxScanCount: 3,
    lastScannedAt: null,
    scannedByHostId: null,
    qrToken: 'qr-beach-club-active-7f3a',
    qrTokenExpiresAt: QR_EXPIRY_FUTURE,
    reEntryToken: null,
    qrDisabled: false,
    issuedAt: '2026-05-10T14:00:00.000Z',
    checkedInAt: null,
  },
  {
    id: 'ticket-yacht-party',
    eventId: 'event-yacht-party',
    guestId: 'user-current',
    status: TicketStatus.Approved,
    scanCount: 0,
    maxScanCount: 1,
    lastScannedAt: null,
    scannedByHostId: null,
    qrToken: 'qr-yacht-party-active-2b91',
    qrTokenExpiresAt: QR_EXPIRY_FUTURE,
    reEntryToken: null,
    qrDisabled: false,
    issuedAt: '2026-05-12T09:30:00.000Z',
    checkedInAt: null,
  },
  {
    id: 'ticket-secret-garden-dinner',
    eventId: 'event-secret-garden-dinner',
    guestId: 'user-current',
    status: TicketStatus.Pending,
    scanCount: 0,
    maxScanCount: 1,
    lastScannedAt: null,
    scannedByHostId: null,
    qrToken: 'qr-garden-pending-9c44',
    qrTokenExpiresAt: QR_EXPIRY_FUTURE,
    reEntryToken: null,
    qrDisabled: true,
    issuedAt: '2026-05-18T16:00:00.000Z',
    checkedInAt: null,
  },
  {
    id: 'ticket-rooftop-party',
    eventId: 'event-rooftop-party',
    guestId: 'user-current',
    status: TicketStatus.Pending,
    scanCount: 0,
    maxScanCount: 2,
    lastScannedAt: null,
    scannedByHostId: null,
    qrToken: 'qr-rooftop-pending-1d22',
    qrTokenExpiresAt: QR_EXPIRY_FUTURE,
    reEntryToken: null,
    qrDisabled: true,
    issuedAt: '2026-05-20T18:22:00.000Z',
    checkedInAt: null,
  },
  {
    id: 'ticket-poolside-social',
    eventId: 'event-poolside-social',
    guestId: 'user-current',
    status: TicketStatus.Pending,
    scanCount: 0,
    maxScanCount: 2,
    lastScannedAt: null,
    scannedByHostId: null,
    qrToken: 'qr-poolside-pending-5a88',
    qrTokenExpiresAt: QR_EXPIRY_FUTURE,
    reEntryToken: null,
    qrDisabled: true,
    issuedAt: '2026-05-21T11:00:00.000Z',
    checkedInAt: null,
  },
  {
    id: 'ticket-concert-afterparty',
    eventId: 'event-concert-afterparty',
    guestId: 'user-current',
    status: TicketStatus.CheckedIn,
    scanCount: 1,
    maxScanCount: 3,
    lastScannedAt: '2026-05-22T23:45:00.000Z',
    scannedByHostId: 'user-host-la',
    qrToken: 'qr-concert-reentry-8e55',
    qrTokenExpiresAt: QR_EXPIRY_FUTURE,
    reEntryToken: 'reentry-concert-8e55',
    qrDisabled: false,
    issuedAt: '2026-05-08T20:00:00.000Z',
    checkedInAt: '2026-05-22T23:45:00.000Z',
  },
  {
    id: 'ticket-sunset-villa',
    eventId: 'event-sunset-villa',
    guestId: 'user-current',
    status: TicketStatus.CheckedIn,
    scanCount: 1,
    maxScanCount: 1,
    lastScannedAt: '2026-06-14T19:05:00.000Z',
    scannedByHostId: 'user-host-mykonos',
    qrToken: 'qr-sunset-used-4a10',
    qrTokenExpiresAt: QR_EXPIRY_PAST,
    reEntryToken: null,
    qrDisabled: true,
    issuedAt: '2026-05-01T10:00:00.000Z',
    checkedInAt: '2026-06-14T19:05:00.000Z',
  },
  {
    id: 'ticket-networking-night',
    eventId: 'event-networking-night',
    guestId: 'user-current',
    status: TicketStatus.Expired,
    scanCount: 0,
    maxScanCount: 2,
    lastScannedAt: null,
    scannedByHostId: null,
    qrToken: 'qr-networking-expired-3f77',
    qrTokenExpiresAt: QR_EXPIRY_PAST,
    reEntryToken: null,
    qrDisabled: true,
    issuedAt: '2025-11-20T12:00:00.000Z',
    checkedInAt: null,
  },
  {
    id: 'ticket-secret-garden-rejected',
    eventId: 'event-secret-garden-dinner',
    guestId: 'user-guest-noah',
    status: TicketStatus.Rejected,
    scanCount: 0,
    maxScanCount: 1,
    lastScannedAt: null,
    scannedByHostId: null,
    qrToken: 'qr-garden-rejected-2e01',
    qrTokenExpiresAt: QR_EXPIRY_PAST,
    reEntryToken: null,
    qrDisabled: true,
    issuedAt: '2026-05-16T14:40:00.000Z',
    checkedInAt: null,
  },
];

export const mockRsvps: MockRsvp[] = [
  {
    eventId: 'event-rooftop-party',
    guestId: 'user-current',
    status: GuestRsvpStatus.Pending,
    requestedAt: '2026-05-20T18:22:00.000Z',
  },
  {
    eventId: 'event-beach-club',
    guestId: 'user-current',
    status: GuestRsvpStatus.Approved,
    requestedAt: '2026-05-08T09:15:00.000Z',
  },
  {
    eventId: 'event-poolside-social',
    guestId: 'user-current',
    status: GuestRsvpStatus.Pending,
    requestedAt: '2026-05-21T11:00:00.000Z',
  },
  {
    eventId: 'event-secret-garden-dinner',
    guestId: 'user-current',
    status: GuestRsvpStatus.Pending,
    requestedAt: '2026-05-18T16:00:00.000Z',
  },
];

function requireGuest(guestId: string) {
  const guest = getUserById(guestId);
  if (!guest) {
    throw new Error(`Mock guest not found: ${guestId}`);
  }
  return guest;
}

export const mockGuestRsvps: MockGuestRsvp[] = [
  {
    id: 'rsvp-001',
    eventId: 'event-rooftop-party',
    guest: requireGuest('user-guest-lina'),
    status: GuestRsvpStatus.Pending,
    requestedAt: '2026-05-21T10:00:00.000Z',
    guestTier: 'regular',
  },
  {
    id: 'rsvp-002',
    eventId: 'event-rooftop-party',
    guest: requireGuest('user-guest-amira'),
    status: GuestRsvpStatus.Pending,
    requestedAt: '2026-05-21T11:30:00.000Z',
    guestTier: 'regular',
  },
  {
    id: 'rsvp-003',
    eventId: 'event-rooftop-party',
    guest: requireGuest('user-guest-alexis'),
    status: GuestRsvpStatus.Approved,
    requestedAt: '2026-05-19T08:00:00.000Z',
    guestTier: 'vip',
  },
  {
    id: 'rsvp-004',
    eventId: 'event-rooftop-party',
    guest: requireGuest('user-guest-marcus'),
    status: GuestRsvpStatus.Approved,
    requestedAt: '2026-05-18T16:45:00.000Z',
    guestTier: 'vip',
  },
  {
    id: 'rsvp-005',
    eventId: 'event-rooftop-party',
    guest: requireGuest('user-guest-noah'),
    status: GuestRsvpStatus.Rejected,
    requestedAt: '2026-05-17T12:00:00.000Z',
    guestTier: 'regular',
  },
  {
    id: 'rsvp-006',
    eventId: 'event-rooftop-party',
    guest: requireGuest('user-guest-zoe'),
    status: GuestRsvpStatus.CheckedIn,
    requestedAt: '2026-05-17T12:00:00.000Z',
    guestTier: 'regular',
  },
  {
    id: 'rsvp-007',
    eventId: 'event-beach-club',
    guest: requireGuest('user-guest-zoe'),
    status: GuestRsvpStatus.Pending,
    requestedAt: '2026-05-22T07:20:00.000Z',
    guestTier: 'regular',
  },
  {
    id: 'rsvp-008',
    eventId: 'event-yacht-party',
    guest: requireGuest('user-guest-noah'),
    status: GuestRsvpStatus.Pending,
    requestedAt: '2026-05-22T09:00:00.000Z',
    guestTier: 'vip',
  },
  {
    id: 'rsvp-009',
    eventId: 'event-secret-garden-dinner',
    guest: requireGuest('user-guest-lina'),
    status: GuestRsvpStatus.Approved,
    requestedAt: '2026-05-15T13:00:00.000Z',
    guestTier: 'vip',
  },
  {
    id: 'rsvp-010',
    eventId: 'event-sunset-villa',
    guest: requireGuest('user-guest-amira'),
    status: GuestRsvpStatus.Pending,
    requestedAt: '2026-05-22T14:10:00.000Z',
    guestTier: 'regular',
  },
  {
    id: 'rsvp-011',
    eventId: 'event-concert-afterparty',
    guest: requireGuest('user-guest-luca'),
    status: GuestRsvpStatus.Approved,
    requestedAt: '2026-05-20T22:00:00.000Z',
    guestTier: 'regular',
  },
  {
    id: 'rsvp-012',
    eventId: 'event-poolside-social',
    guest: requireGuest('user-guest-marcus'),
    status: GuestRsvpStatus.Pending,
    requestedAt: '2026-05-22T15:30:00.000Z',
    guestTier: 'regular',
  },
];

export const mockWalletNotifications: WalletNotification[] = [
  {
    id: 'wn-001',
    ticketId: 'ticket-beach-club',
    type: WalletNotificationType.EventReminder,
    title: 'Beach Club Evening starts soon',
    body: 'Your evening in Ibiza begins at 17:00. Have your QR ready at the gate.',
    read: false,
    createdAt: '2026-05-22T08:00:00.000Z',
  },
  {
    id: 'wn-002',
    ticketId: 'ticket-beach-club',
    type: WalletNotificationType.AddressUnlocked,
    title: 'Address unlocked',
    body: 'Cala Comte Beach Club — exact location is now on your ticket.',
    read: false,
    createdAt: '2026-05-10T14:05:00.000Z',
  },
  {
    id: 'wn-003',
    ticketId: 'ticket-yacht-party',
    type: WalletNotificationType.InviteReceived,
    title: 'You\'re invited',
    body: 'Claire invited you to Yacht Night in Monaco. Your request is pre-approved — view your ticket.',
    read: false,
    createdAt: '2026-05-11T09:00:00.000Z',
  },
  {
    id: 'wn-004',
    ticketId: 'ticket-yacht-party',
    type: WalletNotificationType.TicketReady,
    title: 'Ticket ready',
    body: 'Your Yacht Night pass is ready. Marina details unlock before departure.',
    read: true,
    createdAt: '2026-05-12T09:35:00.000Z',
  },
  {
    id: 'wn-005',
    ticketId: 'ticket-yacht-party',
    type: WalletNotificationType.StatusUpdate,
    title: 'Approved',
    body: 'You\'re approved for Yacht Night. We\'ll notify you when the marina address unlocks.',
    read: true,
    createdAt: '2026-05-12T09:36:00.000Z',
  },
  {
    id: 'wn-006',
    ticketId: 'ticket-rooftop-party',
    type: WalletNotificationType.StatusUpdate,
    title: 'Pending Approval',
    body: 'Your request for Rooftop Dinner is with the host. We\'ll notify you once reviewed.',
    read: true,
    createdAt: '2026-05-20T18:25:00.000Z',
  },
  {
    id: 'wn-007',
    ticketId: 'ticket-secret-garden-dinner',
    type: WalletNotificationType.StatusUpdate,
    title: 'Pending Approval',
    body: 'Secret Garden Dinner — your request is awaiting host review.',
    read: false,
    createdAt: '2026-05-18T16:05:00.000Z',
  },
  {
    id: 'wn-008',
    ticketId: 'ticket-concert-afterparty',
    type: WalletNotificationType.StatusUpdate,
    title: 'Checked In',
    body: 'You\'re checked in at Concert Afterparty. Re-entry QR is active.',
    read: false,
    createdAt: '2026-05-22T23:46:00.000Z',
  },
  {
    id: 'wn-009',
    ticketId: 'ticket-concert-afterparty',
    type: WalletNotificationType.TicketReady,
    title: 'Ticket ready',
    body: 'Your Concert Afterparty QR is live. Show it at the warehouse entrance.',
    read: true,
    createdAt: '2026-05-08T20:05:00.000Z',
  },
  {
    id: 'wn-010',
    ticketId: 'ticket-poolside-social',
    type: WalletNotificationType.EventReminder,
    title: 'Poolside Social this weekend',
    body: 'Your Palm villa afternoon starts Saturday at 16:00. Address unlocks after approval.',
    read: false,
    createdAt: '2026-05-22T10:00:00.000Z',
  },
  {
    id: 'wn-011',
    ticketId: 'ticket-beach-club',
    type: WalletNotificationType.StatusUpdate,
    title: 'Approved',
    body: 'You\'re in for Beach Club Evening. Your ticket and QR are ready.',
    read: true,
    createdAt: '2026-05-10T14:00:00.000Z',
  },
];

export function getTicketsByGuest(guestId: string): MockTicket[] {
  return mockTickets.filter((ticket) => ticket.guestId === guestId);
}

export function getTicketById(id: string): MockTicket | undefined {
  return mockTickets.find((ticket) => ticket.id === id);
}

export function getRsvpStatusForEvent(
  eventId: string,
  guestId: string = mockCurrentUser.id,
): GuestRsvpStatus | null {
  const rsvp = mockRsvps.find(
    (entry) => entry.eventId === eventId && entry.guestId === guestId,
  );
  if (rsvp) {
    return rsvp.status;
  }

  const ticket = mockTickets.find(
    (entry) => entry.eventId === eventId && entry.guestId === guestId,
  );
  if (!ticket) {
    return null;
  }

  switch (ticket.status) {
    case TicketStatus.Pending:
      return GuestRsvpStatus.Pending;
    case TicketStatus.Approved:
    case TicketStatus.CheckedIn:
      return GuestRsvpStatus.Approved;
    case TicketStatus.Rejected:
      return GuestRsvpStatus.Rejected;
    default:
      return null;
  }
}

export function getGuestRsvpsByEvent(eventId: string): MockGuestRsvp[] {
  return mockGuestRsvps.filter((rsvp) => rsvp.eventId === eventId);
}
