import { mockEvents } from '@/data/mockEvents';
import { mockGuestRsvps, mockTickets, mockWalletNotifications } from '@/data/mockTickets';
import { EventType } from '@/types/enums';
import type { MockEvent, MockGuestRsvp, MockTicket, WalletNotification } from '@/types/models';

const SEED_EVENT_INVITE_CODES: Record<string, string> = {
  'event-sunset-villa': 'SUNSET42',
  'event-yacht-party': 'YACHT2026',
  'event-private-house': 'PENTHOUSE1',
};

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

let eventsState: MockEvent[] = clone(mockEvents);
let ticketsState: MockTicket[] = clone(mockTickets);
let guestRsvpsState: MockGuestRsvp[] = clone(mockGuestRsvps);
let walletNotificationsState: WalletNotification[] = clone(mockWalletNotifications);
const MOCK_SAVED_EVENT_IDS = [
  'event-sunset-villa',
  'event-yacht-party',
  'event-rooftop-party',
  'event-beach-club',
  'event-networking-night',
  'event-concert-afterparty',
  'event-secret-garden-dinner',
  'event-private-house',
  'event-house-social',
  'event-poolside-social',
];

let savedEventIdsState: string[] = [...MOCK_SAVED_EVENT_IDS];
let eventInviteCodesState: Record<string, string> = { ...SEED_EVENT_INVITE_CODES };

function seedInviteCodesForEvents(events: MockEvent[]): Record<string, string> {
  const codes = { ...SEED_EVENT_INVITE_CODES };

  for (const event of events) {
    if (event.eventType === EventType.InviteOnly && !codes[event.id]) {
      codes[event.id] = `INV${event.id.slice(-4).toUpperCase()}`;
    }
  }

  return codes;
}

export function getMockEventsState(): MockEvent[] {
  return eventsState;
}

export function setMockEventsState(events: MockEvent[]): void {
  eventsState = events;
}

export function getMockTicketsState(): MockTicket[] {
  return ticketsState;
}

export function setMockTicketsState(tickets: MockTicket[]): void {
  ticketsState = tickets;
}

export function getMockGuestRsvpsState(): MockGuestRsvp[] {
  return guestRsvpsState;
}

export function setMockGuestRsvpsState(rsvps: MockGuestRsvp[]): void {
  guestRsvpsState = rsvps;
}

export function getMockWalletNotificationsState(): WalletNotification[] {
  return walletNotificationsState;
}

export function setMockWalletNotificationsState(notifications: WalletNotification[]): void {
  walletNotificationsState = notifications;
}

export function getMockSavedEventIdsState(): string[] {
  return savedEventIdsState;
}

export function setMockSavedEventIdsState(eventIds: string[]): void {
  savedEventIdsState = eventIds;
}

export function getMockEventInviteCode(eventId: string): string | null {
  return eventInviteCodesState[eventId] ?? null;
}

export function setMockEventInviteCode(eventId: string, inviteCode: string): void {
  eventInviteCodesState = {
    ...eventInviteCodesState,
    [eventId]: inviteCode,
  };
}

export function ensureMockEventInviteCode(eventId: string, fallbackCode: string): string {
  const existing = eventInviteCodesState[eventId];
  if (existing) {
    return existing;
  }

  setMockEventInviteCode(eventId, fallbackCode);
  return fallbackCode;
}

export function resetMockState(): void {
  eventsState = clone(mockEvents);
  ticketsState = clone(mockTickets);
  guestRsvpsState = clone(mockGuestRsvps);
  walletNotificationsState = clone(mockWalletNotifications);
  savedEventIdsState = [...MOCK_SAVED_EVENT_IDS];
  eventInviteCodesState = seedInviteCodesForEvents(eventsState);
}

eventInviteCodesState = seedInviteCodesForEvents(eventsState);
