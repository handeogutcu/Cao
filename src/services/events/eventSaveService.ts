import { isSupabaseConfigured } from '@/services/mockMode';
import { getSupabaseClient, mapSupabaseError } from '@/services/supabase';
import type { MockEvent } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';

import { getMockSavedEvents, saveMockEvent, unsaveMockEvent } from './eventMockFallback';
import { getEventById } from './eventReadService';

export async function saveEvent(
  userId: string,
  eventId: string,
): Promise<ServiceResult<{ saved: boolean }>> {
  if (!userId || !eventId) {
    return fail(ServiceErrorCode.Validation, 'User id and event id are required.');
  }

  if (!isSupabaseConfigured()) {
    saveMockEvent(eventId);
    return ok({ saved: true });
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client
      .from('saved_events')
      .upsert({ user_id: userId, event_id: eventId }, { onConflict: 'user_id,event_id' });

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok({ saved: true });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function unsaveEvent(
  userId: string,
  eventId: string,
): Promise<ServiceResult<{ removed: boolean }>> {
  if (!userId || !eventId) {
    return fail(ServiceErrorCode.Validation, 'User id and event id are required.');
  }

  if (!isSupabaseConfigured()) {
    unsaveMockEvent(eventId);
    return ok({ removed: true });
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client
      .from('saved_events')
      .delete()
      .eq('user_id', userId)
      .eq('event_id', eventId);

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok({ removed: true });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getSavedEvents(userId: string): Promise<ServiceResult<MockEvent[]>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  if (!isSupabaseConfigured()) {
    return ok(getMockSavedEvents());
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('saved_events')
      .select('event_id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    const eventIds = (data ?? []).map((row) => String((row as { event_id: string }).event_id));
    const events: MockEvent[] = [];

    for (const eventId of eventIds) {
      const eventResult = await getEventById(eventId);
      if (eventResult.data) {
        events.push(eventResult.data);
      }
    }

    return ok(events);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}
