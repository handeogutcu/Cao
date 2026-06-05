import { isSupabaseConfigured } from '@/services/mockMode';
import { getSupabaseClient } from '@/services/supabase';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';

export interface ReportRecord {
  id: string;
  reporterId: string;
  reportedUserId: string;
  eventId: string;
  reason: string;
  createdAt: string;
}

export interface BlacklistRecord {
  id: string;
  hostId: string;
  userId: string;
  reason: string;
  createdAt: string;
}

const mockReports: ReportRecord[] = [];
const mockBlacklist: BlacklistRecord[] = [];

function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function reportUser(
  reporterId: string,
  reportedUserId: string,
  eventId: string,
  reason: string,
): Promise<ServiceResult<ReportRecord>> {
  if (!reporterId || !reportedUserId || !eventId || !reason.trim()) {
    return fail(
      ServiceErrorCode.Validation,
      'Reporter id, reported user id, event id, and reason are required.',
    );
  }

  const record: ReportRecord = {
    id: generateId('report'),
    reporterId,
    reportedUserId,
    eventId,
    reason: reason.trim(),
    createdAt: new Date().toISOString(),
  };

  if (!isSupabaseConfigured()) {
    mockReports.unshift(record);
    return ok(record);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('reports')
      .insert({
        reporter_id: reporterId,
        reported_user_id: reportedUserId,
        event_id: eventId,
        reason: reason.trim(),
        status: 'open',
      })
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok({
      id: String((data as { id: string }).id),
      reporterId,
      reportedUserId,
      eventId,
      reason: reason.trim(),
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function blacklistUser(
  hostId: string,
  userId: string,
  reason: string,
): Promise<ServiceResult<BlacklistRecord>> {
  if (!hostId || !userId || !reason.trim()) {
    return fail(ServiceErrorCode.Validation, 'Host id, user id, and reason are required.');
  }

  const record: BlacklistRecord = {
    id: generateId('blacklist'),
    hostId,
    userId,
    reason: reason.trim(),
    createdAt: new Date().toISOString(),
  };

  if (!isSupabaseConfigured()) {
    mockBlacklist.unshift(record);
    return ok(record);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('blacklist')
      .insert({
        host_id: hostId,
        user_id: userId,
        reason: reason.trim(),
      })
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok({
      id: String((data as { id: string }).id),
      hostId,
      userId,
      reason: reason.trim(),
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}
