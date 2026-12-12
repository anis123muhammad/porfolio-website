import type { ReactNode } from "react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { ErrorState } from "@/components/admin/StateViews";
import { Toaster } from "@/components/admin/Toaster";
import { requireAdmin } from "@/lib/auth/admin";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";

interface AdminPageShellProps {
  title: string;
  description?: string;
  children: ReactNode;
}

/**
 * Protected shell for all `/admin/*` management pages (enforces `requireAdmin()`).
 */
export async function AdminPageShell({
  title,
  description,
  children,
}: AdminPageShellProps) {
  const admin = await requireAdmin();
  const configured = hasSupabasePublicEnv();

  return (
    <div className="min-h-screen bg-[#fafafa] lg:flex">
      <AdminSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          title={title}
          description={description}
          adminEmail={admin.email}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 p-5 sm:p-8">
          {!configured ? (
            <ErrorState
              title="Supabase Environment Not Configured"
              message="Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, and ADMIN_EMAIL to .env.local to enable database operations."
            />
          ) : null}
          {children}
        </main>
      </div>

      <Toaster />
    </div>
  );
}
