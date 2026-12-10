import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { ResearchManager } from "@/components/admin/managers/ResearchManager";
import { getAdminTableRows } from "@/lib/cms/queries";
import type { CmsResearch } from "@/types/cms";

export const metadata: Metadata = {
  title: "Research | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminResearchPage() {
  const items = await getAdminTableRows<CmsResearch>(
    "research_entries",
    "display_order",
  );

  return (
    <AdminPageShell
      title="Research"
      description="Manage academic research entries, methodology, datasets, and links."
    >
      <ResearchManager items={items} />
    </AdminPageShell>
  );
}
