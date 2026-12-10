import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { ExperienceManager } from "@/components/admin/managers/ExperienceManager";
import { getAdminTableRows } from "@/lib/cms/queries";
import type { CmsExperience } from "@/types/cms";

export const metadata: Metadata = {
  title: "Experience | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminExperiencePage() {
  const items = await getAdminTableRows<CmsExperience>(
    "experiences",
    "display_order",
  );

  return (
    <AdminPageShell
      title="Experience"
      description="Manage internships, roles, responsibilities, technologies, and outcomes."
    >
      <ExperienceManager items={items} />
    </AdminPageShell>
  );
}
