import type {
  BillingCycle,
  BillingRecordStatus,
  BlacklistStatus,
  EventCategory,
  EventStatus,
  EventType,
  EventVisibility,
  GuestRsvpStatus,
  HostPlanId,
  SubscriptionStatus,
  TicketStatus,
  UserRole,
  WalletNotificationType,
  WalletPassType,
} from '@/types/enums';

export interface MockUser {
  id: string;
  displayName: string;
  username?: string;
  avatarUrl: string;
  role: UserRole;
  bio: string;
  city: string;
  instagram?: string;
  tiktok?: string;
  verified: boolean;
  rating: number;
  reputationScore: number;
  trustScore: number;
  reportsCount: number;
  blacklistStatus: BlacklistStatus;
  eventsJoined: number;
  eventsHosted: number;
  eventsSaved?: number;
  friendsCount: number;
  ticketsCount: number;
}

export interface MockEvent {
  id: string;
  title: string;
  category: EventCategory;
  eventType: EventType;
  coverImage: string;
  city: string;
  locationName: string;
  address: string;
  latitude: number;
  longitude: number;
  addressHidden: boolean;
  addressUnlocked: boolean;
  autoUnlockHoursBefore: number | null;
  addressManuallyUnlocked: boolean;
  date: string;
  startTime: string;
  endTime: string;
  host: MockUser;
  hostVerified: boolean;
  hostRating: number;
  price: number | null;
  currency: string;
  capacity: number;
  goingCount: number;
  tags: string[];
  approvalRequired: boolean;
  visibility: EventVisibility;
  status: EventStatus;
  description: string;
  dressCode: string;
  ageLimit: number;
  guestAvatars: string[];
  reEntryAllowed: boolean;
  qrRefreshIntervalSeconds: number;
  maxScanCountPerTicket: number;
  coHostIds?: string[];
  invitedUserIds?: string[];
  /** Invite-only events: when false, hidden from public discovery feeds. */
  feedVisible?: boolean;
}

export interface MockTicket {
  id: string;
  eventId: string;
  guestId: string;
  status: TicketStatus;
  scanCount: number;
  maxScanCount: number;
  lastScannedAt: string | null;
  scannedByHostId: string | null;
  qrToken: string;
  qrTokenExpiresAt: string;
  reEntryToken: string | null;
  qrDisabled: boolean;
  issuedAt: string;
  checkedInAt: string | null;
}

export type GuestTier = 'vip' | 'regular';

export interface MockGuestRsvp {
  id: string;
  eventId: string;
  guest: MockUser;
  status: GuestRsvpStatus;
  requestedAt: string;
  guestTier?: GuestTier;
}

export interface MockPlan {
  id: HostPlanId;
  name: string;
  billingInterval: BillingCycle;
  price: number;
  currency: string;
  discountLabel?: string;
  features: string[];
  recommended?: boolean;
}

export interface MockSubscription {
  hostId: string;
  planId: HostPlanId | null;
  status: SubscriptionStatus;
  currentPeriodEnd: string | null;
  startedAt: string | null;
}

export interface MockBillingRecord {
  id: string;
  date: string;
  amount: number;
  currency: string;
  description: string;
  status: BillingRecordStatus;
}

export interface WalletNotification {
  id: string;
  ticketId: string;
  type: WalletNotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface QrPayload {
  ticketId: string;
  qrToken: string;
  expiresAt: string;
}

export interface WalletPlaceholderResponse {
  success: boolean;
  message: string;
  passType: WalletPassType;
  passUrl: string | null;
}

export interface CreateEventForm {
  eventType: EventType;
  category: EventCategory;
  title: string;
  description: string;
  coverImage: string | null;
  date: string;
  startTime: string;
  endTime: string;
  city: string;
  locationName: string;
  address: string;
  hideAddressUntilApproval: boolean;
  autoUnlockHoursBefore: number | null;
  capacity: number;
  dressCode: string;
  ageLimit: number;
  visibility: EventVisibility;
  feedVisible: boolean;
  approvalRequired: boolean;
  reEntryAllowed: boolean;
  tags?: string[];
  guestNote?: string;
}
