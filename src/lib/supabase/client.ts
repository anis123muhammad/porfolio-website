import { createBrowserClient } from "@supabase/ssr";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

/**
 * Browser-side Supabase client using public anon credentials only.
 */
export function createSupabaseBrowserClient() {
  const env = getSupabasePublicEnv();
  if (!env) {
    throw new Error(
      "Supabase public environment variables are not configured.",
    );
  }

  return createBrowserClient(env.url, env.anonKey);
}
