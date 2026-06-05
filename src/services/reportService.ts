import { isSupabaseConfigured } from '@/services/mockMode';

import { getSupabaseClient } from '@/services/supabase';

import { fail, ok, type ServiceResult } from '@/types/service';

import { ServiceErrorCode } from '@/types/service';



export interface BlacklistRecord {

  id: string;

  hostId: string;

  userId: string;

  reason: string;

  createdAt: string;

}



const mockBlacklist: BlacklistRecord[] = [];



function generateId(prefix: string): string {

  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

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

