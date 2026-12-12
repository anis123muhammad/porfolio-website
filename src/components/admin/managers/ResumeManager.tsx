"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Field, inputClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { ContentTable } from "@/components/admin/ContentTable";
import { PdfUploadField } from "@/components/admin/PdfUploadField";
import { useEditingRow } from "@/components/admin/useEditingRow";
import { saveResumeDocumentAction } from "@/lib/cms/actions";
import type { CmsResumeDocument } from "@/types/cms";

/** The upload fills in the display filename, which stays editable. */
function ResumeFileFields({ editing }: { editing: CmsResumeDocument | null }) {
  const [filename, setFilename] = useState(
    editing?.filename ?? "Muhammad-Anis-Resume.pdf",
  );

  return (
    <>
      <PdfUploadField
        urlName="file_url"
        storagePathName="storage_path"
        sizeName="file_size_bytes"
        label="Resume PDF File"
        folder="resume"
        defaultUrl={editing?.file_url}
        defaultFilename={editing?.filename}
        defaultStoragePath={editing?.storage_path}
        defaultSize={editing?.file_size_bytes}
        onUploaded={setFilename}
      />
      <Field label="Display Filename" required>
        <input
          name="filename"
          required
          value={filename}
          onChange={(e) => setFilename(e.target.value)}
          className={inputClass}
        />
      </Field>
    </>
  );
}

export function ResumeManager({
  documents,
}: {
  documents: CmsResumeDocument[];
}) {
  const [editing, setEditing] = useEditingRow(
    documents,
    documents.find((d) => d.is_active)?.id ?? null,
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-950">
          Resume PDF Manager
        </h2>
        {editing ? (
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            + Upload New Resume Version
          </button>
        ) : null}
      </div>

      <ContentEditorForm
        key={editing?.id ?? "new-resume"}
        title={
          editing ? `Edit Resume: ${editing.filename}` : "Upload Resume PDF"
        }
        description="Uploaded PDFs are stored in Supabase Storage (`portfolio-documents`). Only published, active resumes appear on /resume."
        action={saveResumeDocumentAction}
        currentStatus={editing?.status ?? "draft"}
      >
        <input type="hidden" name="id" value={editing?.id ?? ""} />

        <ResumeFileFields editing={editing} />

        <div className="grid gap-4">
          <Field label="Download Button Label">
            <input
              name="button_label"
              defaultValue={editing?.button_label ?? "Download PDF"}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
            <input
              type="checkbox"
              name="is_active"
              defaultChecked={editing?.is_active ?? true}
              className="h-4 w-4 rounded border-zinc-300"
            />
            <span>Set as Active Resume</span>
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
            <input
              type="checkbox"
              name="is_visible"
              defaultChecked={editing?.is_visible ?? true}
              className="h-4 w-4 rounded border-zinc-300"
            />
            <span>Visible on /resume</span>
          </label>
        </div>
      </ContentEditorForm>

      <ContentTable
        rows={documents}
        table="resume_documents"
        revalidatePath="/admin/resume"
        getTitle={(r) => r.filename}
        onEdit={(r) => setEditing(r)}
        columns={[
          {
            header: "Filename",
            render: (r) => (
              <span className="font-medium text-zinc-900">{r.filename}</span>
            ),
          },
          {
            header: "Active",
            render: (r) => (r.is_active ? "Active" : "Archived"),
          },
          {
            header: "Download",
            render: (r) => (
              <a
                href={r.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 underline underline-offset-4"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open</span>
              </a>
            ),
          },
        ]}
      />
    </div>
  );
}
