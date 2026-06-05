import * as SecureStore from 'expo-secure-store';

import { mockCurrentUser } from '@/data/mockUsers';
import { isSupabaseConfigured } from '@/services/mockMode';
import {
  mapDbUserToMockUser,
} from '@/services/mappers/dbMappers';
import { getSupabaseClient, mapSupabaseError } from '@/services/supabase';
import type { DbUser } from '@/types/database';
import type { MockUser } from '@/types/models';
import { fail, ok, ServiceErrorCode, type ServiceResult } from '@/types/service';

const MOCK_AUTH_KEY = 'cao_mock_auth_user';
const GUEST_MODE_KEY = 'cao_guest_mode';

async function persistMockUser(user: MockUser | null): Promise<void> {
  try {
    if (user) {
      await SecureStore.setItemAsync(MOCK_AUTH_KEY, JSON.stringify(user));
      await SecureStore.deleteItemAsync(GUEST_MODE_KEY);
      return;
    }

    await SecureStore.deleteItemAsync(MOCK_AUTH_KEY);
  } catch {
    // Ignore secure storage failures in mock mode.
  }
}

async function readMockUser(): Promise<MockUser | null> {
  try {
    const raw = await SecureStore.getItemAsync(MOCK_AUTH_KEY);
    if (!raw) {
      return null;
    }

    return JSON.parse(raw) as MockUser;
  } catch {
    return null;
  }
}

async function setGuestMode(enabled: boolean): Promise<void> {
  try {
    if (enabled) {
      await SecureStore.setItemAsync(GUEST_MODE_KEY, '1');
      await SecureStore.deleteItemAsync(MOCK_AUTH_KEY);
      return;
    }

    await SecureStore.deleteItemAsync(GUEST_MODE_KEY);
  } catch {
    // Ignore secure storage failures.
  }
}

function buildMockUser(email: string, displayName?: string): MockUser {
  return {
    ...mockCurrentUser,
    id: `user-${email.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    displayName: displayName?.trim() || email.split('@')[0] || mockCurrentUser.displayName,
  };
}

async function fetchUserProfile(userId: string): Promise<ServiceResult<MockUser>> {
  try {
    const client = getSupabaseClient();
    const { data, error } = await client.from('users').select('*').eq('id', userId).single();

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok(mapDbUserToMockUser(data as unknown as DbUser));
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function signUpEmail(
  email: string,
  password: string,
  displayName?: string,
): Promise<ServiceResult<MockUser>> {
  return signUp(email, password, displayName);
}

export async function loginEmail(
  email: string,
  password: string,
): Promise<ServiceResult<MockUser>> {
  return signIn(email, password);
}

export async function signIn(
  email: string,
  password: string,
): Promise<ServiceResult<MockUser>> {
  if (!email.trim() || !password.trim()) {
    return fail(ServiceErrorCode.Validation, 'Email and password are required.');
  }

  if (!isSupabaseConfigured()) {
    const user = buildMockUser(email);
    await persistMockUser(user);
    return ok(user);
  }

  try {
    const client = getSupabaseClient();
    const { data: authData, error: authError } = await client.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      const mapped = mapSupabaseError(authError);
      return fail(mapped.code, mapped.message);
    }

    const userId = authData.user?.id;
    if (!userId) {
      return fail(ServiceErrorCode.Unauthorized, 'Unable to resolve authenticated user.');
    }

    return fetchUserProfile(userId);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function signUp(
  email: string,
  password: string,
  displayName?: string,
): Promise<ServiceResult<MockUser>> {
  if (!email.trim() || !password.trim()) {
    return fail(ServiceErrorCode.Validation, 'Email and password are required.');
  }

  if (!isSupabaseConfigured()) {
    const user = buildMockUser(email, displayName);
    await persistMockUser(user);
    return ok(user);
  }

  try {
    const client = getSupabaseClient();
    const { data: authData, error: authError } = await client.auth.signUp({
      email,
      password,
      options: displayName ? { data: { display_name: displayName } } : undefined,
    });

    if (authError) {
      const mapped = mapSupabaseError(authError);
      return fail(mapped.code, mapped.message);
    }

    const userId = authData.user?.id;
    if (!userId) {
      return fail(ServiceErrorCode.Unauthorized, 'Unable to resolve authenticated user.');
    }

    return fetchUserProfile(userId);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function logout(): Promise<ServiceResult<{ signedOut: boolean }>> {
  return signOut();
}

export async function signOut(): Promise<ServiceResult<{ signedOut: boolean }>> {
  if (!isSupabaseConfigured()) {
    await persistMockUser(null);
    return ok({ signedOut: true });
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client.auth.signOut();

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok({ signedOut: true });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function restoreSession(): Promise<ServiceResult<MockUser | null>> {
  if (!isSupabaseConfigured()) {
    return ok(await readMockUser());
  }

  try {
    const client = getSupabaseClient();
    const { data: sessionData, error: sessionError } = await client.auth.getSession();

    if (sessionError) {
      const mapped = mapSupabaseError(sessionError);
      return fail(mapped.code, mapped.message);
    }

    const userId = sessionData.session?.user?.id;
    if (!userId) {
      return ok(null);
    }

    const profile = await fetchUserProfile(userId);
    if (profile.error) {
      return fail(profile.error.code, profile.error.message);
    }

    return ok(profile.data);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getCurrentUser(): Promise<ServiceResult<MockUser | null>> {
  return restoreSession();
}

export async function continueAsGuest(): Promise<ServiceResult<null>> {
  await setGuestMode(true);

  if (isSupabaseConfigured()) {
    await signOut();
  } else {
    await persistMockUser(null);
  }

  return ok(null);
}

export async function signInWithGoogle(): Promise<ServiceResult<MockUser>> {
  if (!isSupabaseConfigured()) {
    const user = buildMockUser('google.mock@cao.app', 'Google Guest');
    await persistMockUser(user);
    return ok(user);
  }

  return fail(
    ServiceErrorCode.Unknown,
    'Google sign-in is not configured yet. Wire OAuth in authService.',
  );
}

export async function signInWithApple(): Promise<ServiceResult<MockUser>> {
  if (!isSupabaseConfigured()) {
    const user = buildMockUser('apple.mock@cao.app', 'Apple Guest');
    await persistMockUser(user);
    return ok(user);
  }

  return fail(
    ServiceErrorCode.Unknown,
    'Apple sign-in is not configured yet. Wire OAuth in authService.',
  );
}
