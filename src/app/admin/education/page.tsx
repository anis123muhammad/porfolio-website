import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { EducationManager } from "@/components/admin/managers/EducationManager";
import { getAdminTableRows } from "@/lib/cms/queries";
import type { CmsEducation } from "@/types/cms";

export const metadata: Metadata = {
  title: "Education | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminEducationPage() {
  const items = await getAdminTableRows<CmsEducation>(
    "education_entries",
    "display_order",
  );

  return (
    <AdminPageShell
      title="Education"
      description="Manage university degrees, grades, achievements, and coursework."
    >
      <EducationManager items={items} />
    </AdminPageShell>
  );
}
