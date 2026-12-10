import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { AchievementsManager } from "@/components/admin/managers/AchievementsManager";
import { getAdminTableRows } from "@/lib/cms/queries";
import type { CmsAchievement } from "@/types/cms";

export const metadata: Metadata = {
  title: "Achievements | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminAchievementsPage() {
  const items = await getAdminTableRows<CmsAchievement>(
    "achievements",
    "display_order",
  );

  return (
    <AdminPageShell
      title="Achievements & Hackathons"
      description="Manage hackathon awards, competitions, scholarships, and milestones."
    >
      <AchievementsManager items={items} />
    </AdminPageShell>
  );
}
