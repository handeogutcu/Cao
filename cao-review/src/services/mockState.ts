import { mockEvents } from '@/data/mockEvents';
import { mockGuestRsvps, mockTickets, mockWalletNotifications } from '@/data/mockTickets';
import { mockCurrentSubscription } from '@/data/mockSubscriptions';
import type { MockEvent, MockGuestRsvp, MockSubscription, MockTicket, WalletNotification } from '@/types/models';

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

let eventsState: MockEvent[] = clone(mockEvents);
let ticketsState: MockTicket[] = clone(mockTickets);
let guestRsvpsState: MockGuestRsvp[] = clone(mockGuestRsvps);
let walletNotificationsState: WalletNotification[] = clone(mockWalletNotifications);
let subscriptionState: MockSubscription = clone(mockCurrentSubscription);
let savedEventIdsState: string[] = ['event-sunset-villa', 'event-yacht-party'];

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

export function getMockSubscriptionState(): MockSubscription {
  return subscriptionState;
}

export function setMockSubscriptionState(subscription: MockSubscription): void {
  subscriptionState = subscription;
}

export function resetMockState(): void {
  eventsState = clone(mockEvents);
  ticketsState = clone(mockTickets);
  guestRsvpsState = clone(mockGuestRsvps);
  walletNotificationsState = clone(mockWalletNotifications);
  subscriptionState = clone(mockCurrentSubscription);
  savedEventIdsState = ['event-sunset-villa', 'event-yacht-party'];
}
