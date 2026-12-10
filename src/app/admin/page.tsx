import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { DashboardOverview } from "@/components/admin/DashboardOverview";
import { getAdminDashboardSummary } from "@/lib/cms/queries";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const summary = await getAdminDashboardSummary();

  return (
    <AdminPageShell
      title="Dashboard Overview"
      description="Summary of portfolio sections, publishing status, and recent updates."
    >
      <DashboardOverview summary={summary} />
    </AdminPageShell>
  );
}
