export const UserRole = {
  Guest: 'guest',
  Host: 'host',
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const EventType = {
  Free: 'free',
  Paid: 'paid',
  InviteOnly: 'invite_only',
} as const;
export type EventType = (typeof EventType)[keyof typeof EventType];

export const EventCategory = {
  HouseParty: 'house_party',
  VillaParty: 'villa_party',
  YachtParty: 'yacht_party',
  BeachEvent: 'beach_event',
  RooftopParty: 'rooftop_party',
  PrivateDinner: 'private_dinner',
  ConcertAfterparty: 'concert_afterparty',
  Networking: 'networking',
} as const;
export type EventCategory = (typeof EventCategory)[keyof typeof EventCategory];

export const EventVisibility = {
  Public: 'public',
  Private: 'private',
  InviteOnly: 'invite_only',
} as const;
export type EventVisibility = (typeof EventVisibility)[keyof typeof EventVisibility];

export const EventStatus = {
  Draft: 'draft',
  Published: 'published',
  Live: 'live',
  Ended: 'ended',
  Cancelled: 'cancelled',
} as const;
export type EventStatus = (typeof EventStatus)[keyof typeof EventStatus];

export const TicketStatus = {
  Pending: 'pending',
  Approved: 'approved',
  Rejected: 'rejected',
  CheckedIn: 'checked_in',
  Expired: 'expired',
  Cancelled: 'cancelled',
} as const;
export type TicketStatus = (typeof TicketStatus)[keyof typeof TicketStatus];

export const GuestRsvpStatus = {
  Pending: 'pending',
  Approved: 'approved',
  Rejected: 'rejected',
  CheckedIn: 'checked_in',
} as const;
export type GuestRsvpStatus = (typeof GuestRsvpStatus)[keyof typeof GuestRsvpStatus];

export const RsvpStatus = {
  None: 'none',
  Requested: 'requested',
  Going: 'going',
  Declined: 'declined',
} as const;
export type RsvpStatus = (typeof RsvpStatus)[keyof typeof RsvpStatus];

export const ApprovalStatus = {
  Pending: 'pending',
  Approved: 'approved',
  Rejected: 'rejected',
} as const;
export type ApprovalStatus = (typeof ApprovalStatus)[keyof typeof ApprovalStatus];

export const BillingCycle = {
  Monthly: 'monthly',
  Yearly: 'yearly',
} as const;
export type BillingCycle = (typeof BillingCycle)[keyof typeof BillingCycle];

export const SubscriptionStatus = {
  Active: 'active',
  Cancelled: 'cancelled',
  PastDue: 'past_due',
  None: 'none',
} as const;
export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus];

export const BillingRecordStatus = {
  Paid: 'paid',
  Pending: 'pending',
  Failed: 'failed',
} as const;
export type BillingRecordStatus =
  (typeof BillingRecordStatus)[keyof typeof BillingRecordStatus];

export const WalletNotificationType = {
  EventReminder: 'event_reminder',
  AddressUnlocked: 'address_unlocked',
  StatusUpdate: 'status_update',
  InviteReceived: 'invite_received',
  TicketReady: 'ticket_ready',
} as const;
export type WalletNotificationType =
  (typeof WalletNotificationType)[keyof typeof WalletNotificationType];

export const AddressUnlockMode = {
  OnApproval: 'on_approval',
  HoursBefore: 'hours_before',
  Manual: 'manual',
} as const;
export type AddressUnlockMode =
  (typeof AddressUnlockMode)[keyof typeof AddressUnlockMode];

export const ScanResult = {
  Valid: 'valid',
  AlreadyUsed: 'already_used',
  Expired: 'expired',
  Invalid: 'invalid',
  ReEntry: 're_entry',
} as const;
export type ScanResult = (typeof ScanResult)[keyof typeof ScanResult];

export const BlacklistStatus = {
  None: 'none',
  Flagged: 'flagged',
  Blocked: 'blocked',
} as const;
export type BlacklistStatus = (typeof BlacklistStatus)[keyof typeof BlacklistStatus];

export const WalletPassType = {
  Apple: 'apple',
  Google: 'google',
} as const;
export type WalletPassType = (typeof WalletPassType)[keyof typeof WalletPassType];

export const HostPlanId = {
  MonthlyUnlimited: 'monthly_unlimited',
  YearlyUnlimited: 'yearly_unlimited',
} as const;
export type HostPlanId = (typeof HostPlanId)[keyof typeof HostPlanId];
