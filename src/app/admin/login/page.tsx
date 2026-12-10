import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { getAuthenticatedAdmin } from "@/lib/auth/admin";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const admin = await getAuthenticatedAdmin();
  if (admin) {
    redirect("/admin");
  }

  const configured = hasSupabasePublicEnv();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#fafafa] px-4 py-12">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-zinc-200/90 bg-white p-8 shadow-2xs">
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-950 font-mono text-sm font-semibold text-white">
            MA
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-950">
            Portfolio Admin Login
          </h1>
          <p className="text-xs leading-relaxed text-zinc-500">
            Private single-admin access. Public registration is disabled.
          </p>
        </div>

        <AdminLoginForm configured={configured} />

        <div className="border-t border-zinc-100 pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            &larr; Return to Public Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
