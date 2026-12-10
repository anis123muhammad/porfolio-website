import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { ResumeManager } from "@/components/admin/managers/ResumeManager";
import { getAdminTableRows } from "@/lib/cms/queries";
import type { CmsResumeDocument } from "@/types/cms";

export const metadata: Metadata = {
  title: "Resume Manager | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminResumePage() {
  const documents = await getAdminTableRows<CmsResumeDocument>(
    "resume_documents",
    "updated_at",
    false,
  );

  return (
    <AdminPageShell
      title="Resume Manager"
      description="Upload, preview, replace, and publish your resume PDF."
    >
      <ResumeManager documents={documents} />
    </AdminPageShell>
  );
}
