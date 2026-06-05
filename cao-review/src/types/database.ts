import type {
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
} from '@/types/enums';

/** Supabase `users` table row. */
export interface DbUser {
  id: string;
  full_name: string;
  username: string | null;
  avatar_url: string | null;
  city: string | null;
  bio: string | null;
  verified: boolean;
  rating: number;
  trust_score: number;
  role: UserRole;
  created_at: string;
}

/** Supabase `host_profiles` table row. */
export interface DbHostProfile {
  id: string;
  user_id: string;
  display_name: string | null;
  bio: string | null;
  city: string | null;
  verified: boolean;
  rating: number;
  trust_score: number;
  events_hosted: number;
  total_revenue: number;
  currency: string | null;
  created_at: string;
  updated_at: string;
}

/** Supabase `events` table row. */
export interface DbEvent {
  id: string;
  host_id: string;
  title: string;
  description: string;
  category: EventCategory;
  event_type: EventType;
  cover_image_url: string | null;
  city: string;
  location_name: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  address_hidden: boolean;
  address_unlocked: boolean;
  approval_required: boolean;
  capacity: number;
  going_count: number;
  price: number | null;
  currency: string;
  dress_code: string | null;
  age_limit: number | null;
  start_datetime: string;
  end_datetime: string;
  status: EventStatus;
  visibility: EventVisibility;
  tags: string[] | null;
  re_entry_allowed: boolean;
  qr_refresh_interval_seconds: number | null;
  max_scan_count_per_ticket: number | null;
  auto_unlock_hours_before: number | null;
  created_at: string;
}

/** Supabase `event_guests` table row. */
export interface DbEventGuest {
  id: string;
  event_id: string;
  user_id: string;
  rsvp_status: GuestRsvpStatus;
  approval_status: GuestRsvpStatus;
  guest_tier: 'vip' | 'regular' | null;
  requested_at: string;
  created_at: string;
}

/** Supabase `tickets` table row. */
export interface DbTicket {
  id: string;
  event_id: string;
  user_id: string;
  status: TicketStatus;
  qr_token: string | null;
  qr_token_expires_at: string | null;
  ticket_code: string | null;
  checked_in: boolean;
  checked_in_at: string | null;
  scan_count: number;
  max_scan_count: number;
  wallet_created: boolean;
  re_entry_token: string | null;
  qr_disabled: boolean;
  created_at: string;
}

/** Supabase `event_checkins` table row. */
export interface DbEventCheckin {
  id: string;
  event_id: string;
  ticket_id: string;
  scanned_by: string;
  scanned_at: string;
  scan_result: string;
  created_at: string;
}

/** Supabase `notifications` table row. */
export interface DbNotification {
  id: string;
  user_id: string;
  ticket_id: string | null;
  event_id: string | null;
  type: WalletNotificationType;
  title: string;
  body: string;
  read: boolean;
  created_at: string;
}

/** Supabase `host_plans` table row. */
export interface DbHostPlan {
  id: HostPlanId;
  name: string;
  billing_interval: string;
  price: number;
  currency: string;
  features: string[] | null;
  recommended: boolean;
  created_at: string;
}

/** Supabase `host_subscriptions` table row. */
export interface DbHostSubscription {
  id: string;
  host_id: string;
  plan_id: HostPlanId | null;
  status: SubscriptionStatus;
  current_period_end: string | null;
  started_at: string | null;
  created_at: string;
}

/** Supabase `reports` table row. */
export interface DbReport {
  id: string;
  reporter_id: string;
  reported_user_id: string | null;
  event_id: string | null;
  reason: string;
  details: string | null;
  status: string;
  created_at: string;
}

/** Supabase `blacklist` table row. */
export interface DbBlacklistEntry {
  id: string;
  host_id: string;
  user_id: string;
  reason: string | null;
  status: BlacklistStatus;
  created_at: string;
}

/** Supabase `saved_events` table row. */
export interface DbSavedEvent {
  id: string;
  user_id: string;
  event_id: string;
  created_at: string;
}

type TableDef<TRow> = {
  Row: TRow;
  Insert: Record<string, unknown>;
  Update: Record<string, unknown>;
  Relationships: [];
};

/** Typed Supabase schema for the Ćao public schema. */
export type Database = {
  public: {
    Tables: {
      users: TableDef<DbUser>;
      host_profiles: TableDef<DbHostProfile>;
      events: TableDef<DbEvent>;
      event_guests: TableDef<DbEventGuest>;
      tickets: TableDef<DbTicket>;
      event_checkins: TableDef<DbEventCheckin>;
      notifications: TableDef<DbNotification>;
      host_plans: TableDef<DbHostPlan>;
      host_subscriptions: TableDef<DbHostSubscription>;
      reports: TableDef<DbReport>;
      blacklist: TableDef<DbBlacklistEntry>;
      saved_events: TableDef<DbSavedEvent>;
      invites: TableDef<Record<string, unknown>>;
      wallet_notifications: TableDef<DbNotification>;
      transactions: TableDef<Record<string, unknown>>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};
