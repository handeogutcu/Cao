import { mockCurrentUser } from '@/data/mockUsers';
import { mapDbEventToMockEvent, mapDbUserToMockUser } from '@/services/mappers/dbMappers';
import { getSupabaseClient } from '@/services/supabase';
import type { DbEvent, DbUser } from '@/types/database';
import type { CreateEventForm, MockEvent } from '@/types/models';

export async function mapDbEventsWithHosts(rows: DbEvent[]): Promise<MockEvent[]> {
  if (rows.length === 0) {
    return [];
  }

  const client = getSupabaseClient();
  const hostIds = [...new Set(rows.map((row) => row.host_id))];
  const { data: hosts, error } = await client.from('users').select('*').in('id', hostIds);

  if (error) {
    throw new Error(error.message);
  }

  const hostMap = new Map(
    (hosts ?? []).map((host) => [host.id, mapDbUserToMockUser(host as unknown as DbUser)]),
  );

  return rows.map((row) =>
    mapDbEventToMockEvent(row, hostMap.get(row.host_id) ?? mockCurrentUser),
  );
}

export function buildEventInsertPayload(payload: CreateEventForm, hostId: string) {
  return {
    host_id: hostId,
    title: payload.title,
    description: payload.description,
    category: payload.category,
    event_type: payload.eventType,
    cover_image_url: payload.coverImage,
    city: payload.city,
    location_name: payload.locationName,
    address: payload.address,
    address_hidden: payload.hideAddressUntilApproval,
    capacity: payload.capacity,
    dress_code: payload.dressCode,
    age_limit: payload.ageLimit,
    visibility: payload.visibility,
    approval_required: payload.approvalRequired,
    re_entry_allowed: payload.reEntryAllowed,
  };
}
