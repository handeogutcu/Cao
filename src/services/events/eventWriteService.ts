import { isSupabaseConfigured } from '@/services/mockMode';
import { getSupabaseClient } from '@/services/supabase';
import type { CreateEventForm, MockEvent } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';

import {
  cancelMockEvent,
  createMockEventFromForm,
  updateMockEvent,
} from './eventMockFallback';
import { buildEventInsertPayload } from './eventMappers';

export async function createEvent(
  payload: CreateEventForm,
  hostId: string,
): Promise<ServiceResult<MockEvent>> {
  if (!payload.title.trim()) {
    return fail(ServiceErrorCode.Validation, 'Event title is required.');
  }

  if (!isSupabaseConfigured()) {
    return createMockEventFromForm(payload, hostId);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('events')
      .insert(buildEventInsertPayload(payload, hostId))
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockEvent);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function updateEvent(
  eventId: string,
  payload: Partial<CreateEventForm>,
): Promise<ServiceResult<MockEvent>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  if (!isSupabaseConfigured()) {
    return updateMockEvent(eventId, payload);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('events')
      .update(payload as Record<string, unknown>)
      .eq('id', eventId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok(data as unknown as MockEvent);
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function deleteEvent(eventId: string): Promise<ServiceResult<{ deleted: boolean }>> {
  if (!eventId) {
    return fail(ServiceErrorCode.Validation, 'Event id is required.');
  }

  if (!isSupabaseConfigured()) {
    return cancelMockEvent(eventId);
  }

  try {
    const client = getSupabaseClient();
    const { error } = await client
      .from('events')
      .update({ status: 'cancelled' })
      .eq('id', eventId);

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok({ deleted: true });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}
