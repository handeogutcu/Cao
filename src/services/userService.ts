import { getUserById, mockCurrentUser } from '@/data/mockUsers';
import { isSupabaseConfigured } from '@/services/mockMode';
import { mapDbUserToMockUser } from '@/services/mappers/dbMappers';
import { getSupabaseClient, mapSupabaseError } from '@/services/supabase';
import type { DbUser } from '@/types/database';
import type { MockUser } from '@/types/models';
import { fail, ok, ServiceErrorCode, type ServiceResult } from '@/types/service';

export type UpdateUserProfilePayload = Partial<
  Pick<MockUser, 'displayName' | 'username' | 'bio' | 'city' | 'avatarUrl' | 'instagram' | 'tiktok'>
>;

export async function getUserProfile(userId: string): Promise<ServiceResult<MockUser | null>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  if (!isSupabaseConfigured()) {
    return ok(getUserById(userId) ?? (userId === mockCurrentUser.id ? mockCurrentUser : null));
  }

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

export async function updateUserProfile(
  userId: string,
  updates: UpdateUserProfilePayload,
): Promise<ServiceResult<MockUser>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  if (!isSupabaseConfigured()) {
    const current = getUserById(userId) ?? mockCurrentUser;
    const updated: MockUser = {
      ...current,
      displayName: updates.displayName ?? current.displayName,
      username: updates.username ?? current.username,
      bio: updates.bio ?? current.bio,
      city: updates.city ?? current.city,
      avatarUrl: updates.avatarUrl ?? current.avatarUrl,
      instagram: updates.instagram ?? current.instagram,
      tiktok: updates.tiktok ?? current.tiktok,
    };

    if (userId === mockCurrentUser.id) {
      Object.assign(mockCurrentUser, updated);
    }

    return ok(updated);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('users')
      .update({
        full_name: updates.displayName,
        bio: updates.bio,
        city: updates.city,
        avatar_url: updates.avatarUrl,
      })
      .eq('id', userId)
      .select('*')
      .single();

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok(mapDbUserToMockUser(data as unknown as DbUser));
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getHostProfile(userId: string): Promise<ServiceResult<Record<string, unknown> | null>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  if (!isSupabaseConfigured()) {
    return ok(null);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('host_profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok((data as Record<string, unknown> | null) ?? null);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}
