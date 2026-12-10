import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { ProjectsManager } from "@/components/admin/managers/ProjectsManager";
import { getAdminTableRows } from "@/lib/cms/queries";
import type { CmsProject } from "@/types/cms";

export const metadata: Metadata = {
  title: "Projects | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminProjectsPage() {
  const projects = await getAdminTableRows<CmsProject>(
    "projects",
    "display_order",
  );

  return (
    <AdminPageShell
      title="Projects"
      description="Manage featured projects, problem/role descriptions, media, and links."
    >
      <ProjectsManager projects={projects} />
    </AdminPageShell>
  );
}
