import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { SkillsManager } from "@/components/admin/managers/SkillsManager";
import { getAdminTableRows } from "@/lib/cms/queries";
import type { CmsSkill, CmsSkillCategory } from "@/types/cms";

export const metadata: Metadata = {
  title: "Technical Skills | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminSkillsPage() {
  const [categories, skills] = await Promise.all([
    getAdminTableRows<CmsSkillCategory>("skill_categories", "display_order"),
    getAdminTableRows<CmsSkill>("skills", "display_order"),
  ]);

  return (
    <AdminPageShell
      title="Technical Skills"
      description="Manage skill categories and individual skills with ordering and visibility."
    >
      <SkillsManager categories={categories} skills={skills} />
    </AdminPageShell>
  );
}
