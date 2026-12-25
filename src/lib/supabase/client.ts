/**
 * Sprint 2 Supabase configuration helper.
 * Detects whether NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are configured
 * so the app seamlessly falls back to localStorage persistence during Sprint 1.
 */
export interface SupabaseEnvStatus {
  configured: boolean;
  url: string | null;
}

export function getSupabaseStatus(): SupabaseEnvStatus {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? null;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? null;
  return {
    configured: Boolean(url && key),
    url,
  };
}
