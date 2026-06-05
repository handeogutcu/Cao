/**
 * Expo public environment configuration for Supabase.
 * Set values in `.env` (see `.env.example`). Never commit real keys.
 */
export const env = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
} as const;

export function getSupabaseEnv(): { url: string; anonKey: string } {
  return {
    url: env.supabaseUrl.trim(),
    anonKey: env.supabaseAnonKey.trim(),
  };
}

export function hasSupabaseEnv(): boolean {
  const { url, anonKey } = getSupabaseEnv();
  return url.length > 0 && anonKey.length > 0;
}
