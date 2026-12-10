import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { NavigationManager } from "@/components/admin/managers/NavigationManager";
import { getAdminTableRows } from "@/lib/cms/queries";
import type { CmsNavigationItem } from "@/types/cms";

export const metadata: Metadata = {
  title: "Navigation | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminNavigationPage() {
  const items = await getAdminTableRows<CmsNavigationItem>(
    "navigation_items",
    "display_order",
  );

  return (
    <AdminPageShell
      title="Navigation"
      description="Manage top navbar links, section anchors, ordering, and visibility."
    >
      <NavigationManager items={items} />
    </AdminPageShell>
  );
}
