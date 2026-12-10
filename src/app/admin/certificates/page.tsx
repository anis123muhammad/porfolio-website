import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { CertificatesManager } from "@/components/admin/managers/CertificatesManager";
import { getAdminTableRows } from "@/lib/cms/queries";
import type { CmsCertificate } from "@/types/cms";

export const metadata: Metadata = {
  title: "Certificates | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminCertificatesPage() {
  const items = await getAdminTableRows<CmsCertificate>(
    "certificates",
    "display_order",
  );

  return (
    <AdminPageShell
      title="Certificates"
      description="Manage credentials, verification URLs, and certificate images or PDFs."
    >
      <CertificatesManager items={items} />
    </AdminPageShell>
  );
}
