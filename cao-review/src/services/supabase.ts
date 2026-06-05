import { createClient, type AuthError, type PostgrestError, SupabaseClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';

import { getSupabaseEnv, hasSupabaseEnv } from '@/config/env';
import { isSupabaseConfigured } from '@/services/mockMode';
import { ServiceErrorCode, type ServiceError } from '@/types/service';

const SECURE_STORE_KEY_PREFIX = 'cao.supabase.auth.';

const ExpoSecureStoreAdapter = {
  getItem: (key: string) => SecureStore.getItemAsync(SECURE_STORE_KEY_PREFIX + key),
  setItem: (key: string, value: string) =>
    SecureStore.setItemAsync(SECURE_STORE_KEY_PREFIX + key, value),
  removeItem: (key: string) => SecureStore.deleteItemAsync(SECURE_STORE_KEY_PREFIX + key),
};

type GenericTable = {
  Row: Record<string, unknown>;
  Insert: Record<string, unknown>;
  Update: Record<string, unknown>;
  Relationships: [];
};

/** Supabase schema shape — use `src/types/database.ts` for typed row interfaces. */
export type Database = {
  public: {
    Tables: {
      users: GenericTable;
      host_profiles: GenericTable;
      events: GenericTable;
      event_guests: GenericTable;
      tickets: GenericTable;
      event_checkins: GenericTable;
      notifications: GenericTable;
      host_plans: GenericTable;
      host_subscriptions: GenericTable;
      reports: GenericTable;
      blacklist: GenericTable;
      saved_events: GenericTable;
      invites: GenericTable;
      wallet_notifications: GenericTable;
      transactions: GenericTable;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};

export type SupabaseClientType = SupabaseClient<Database>;

export class SupabaseServiceError extends Error {
  readonly code: ServiceErrorCode;

  constructor(code: ServiceErrorCode, message: string) {
    super(message);
    this.name = 'SupabaseServiceError';
    this.code = code;
  }
}

export function mapSupabaseError(error: PostgrestError | AuthError | Error): ServiceError {
  const message = error.message || 'Unexpected Supabase error.';
  const lower = message.toLowerCase();

  if ('code' in error && error.code === 'PGRST116') {
    return { code: ServiceErrorCode.NotFound, message };
  }

  if (lower.includes('jwt') || lower.includes('not authorized') || lower.includes('invalid login')) {
    return { code: ServiceErrorCode.Unauthorized, message };
  }

  if (lower.includes('duplicate') || lower.includes('already exists')) {
    return { code: ServiceErrorCode.Conflict, message };
  }

  if (lower.includes('network') || lower.includes('fetch')) {
    return { code: ServiceErrorCode.Network, message };
  }

  return { code: ServiceErrorCode.Unknown, message };
}

function createSupabaseClient(): SupabaseClient<Database> | null {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const { url, anonKey } = getSupabaseEnv();

  return createClient<Database>(url, anonKey, {
    auth: {
      storage: ExpoSecureStoreAdapter,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
}

export const supabase = createSupabaseClient();

export function isSupabaseClientAvailable(): boolean {
  return supabase != null;
}

export function getSupabaseClient(): SupabaseClient<Database> {
  if (!supabase) {
    throw new SupabaseServiceError(
      ServiceErrorCode.Unknown,
      'Supabase is not configured. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in .env.',
    );
  }

  return supabase;
}

export function getSupabaseConfigStatus(): {
  configured: boolean;
  hasUrl: boolean;
  hasAnonKey: boolean;
} {
  const { url, anonKey } = getSupabaseEnv();
  return {
    configured: hasSupabaseEnv(),
    hasUrl: url.length > 0,
    hasAnonKey: anonKey.length > 0,
  };
}
