import { redirect } from "next/navigation";
import { getConfiguredAdminEmail } from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface AuthenticatedAdmin {
  userId: string;
  email: string;
}

/**
 * Verifies the current Supabase user and checks trusted server-side admin status
 * via the `admin_users` table (and optional `ADMIN_EMAIL` env constraint).
 */
export async function getAuthenticatedAdmin(): Promise<AuthenticatedAdmin | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return null;
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user || !user.email) {
    return null;
  }

  const configuredEmail = getConfiguredAdminEmail();
  if (configuredEmail && user.email.toLowerCase() !== configuredEmail) {
    return null;
  }

  const { data: adminRecord, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id, email, role")
    .eq("user_id", user.id)
    .eq("role", "admin")
    .maybeSingle();

  if (adminError || !adminRecord) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email,
  };
}

/**
 * Server-side guard for protected admin pages and Server Actions.
 */
export async function requireAdmin(): Promise<AuthenticatedAdmin> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }
  return admin;
}
