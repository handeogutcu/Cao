import { hasSupabaseEnv } from '@/config/env';

export function isSupabaseConfigured(): boolean {
  return hasSupabaseEnv();
}
