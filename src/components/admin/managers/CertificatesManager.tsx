"use client";

import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { ContentTable } from "@/components/admin/ContentTable";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { PdfUploadField } from "@/components/admin/PdfUploadField";
import { useEditingRow } from "@/components/admin/useEditingRow";
import { saveCertificateAction } from "@/lib/cms/actions";
import type { CmsCertificate } from "@/types/cms";

export function CertificatesManager({ items }: { items: CmsCertificate[] }) {
  const [editing, setEditing] = useEditingRow(items);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-950">Certificates</h2>
        {editing ? (
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            + Add Certificate
          </button>
        ) : null}
      </div>

      <ContentEditorForm
        key={editing?.id ?? "new-cert"}
        title={editing ? `Edit Certificate: ${editing.title}` : "Add Certificate"}
        action={saveCertificateAction}
        currentStatus={editing?.status ?? "draft"}
      >
        <input type="hidden" name="id" value={editing?.id ?? ""} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Certificate Title" required>
            <input
              name="title"
              required
              defaultValue={editing?.title ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Issuing Organization">
            <input
              name="issuing_organization"
              defaultValue={editing?.issuing_organization ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <Field label="Issue Date">
            <input
              name="issue_date"
              defaultValue={editing?.issue_date ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Expiration Date (Optional)">
            <input
              name="expiration_date"
              defaultValue={editing?.expiration_date ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Credential ID">
            <input
              name="credential_id"
              defaultValue={editing?.credential_id ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Display Order">
            <input
              name="display_order"
              type="number"
              defaultValue={editing?.display_order ?? 0}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Credential URL">
            <input
              name="credential_url"
              defaultValue={editing?.credential_url ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Related Skills" hint="Comma-separated">
            <input
              name="related_skills"
              defaultValue={(editing?.related_skills ?? []).join(", ")}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <ImageUploadField
            name="certificate_image_url"
            label="Certificate Image (Optional)"
            folder="certificates"
            defaultValue={editing?.certificate_image_url}
          />
          <PdfUploadField
            urlName="certificate_pdf_url"
            label="Certificate PDF (Optional)"
            folder="certificates"
            defaultUrl={editing?.certificate_pdf_url}
          />
        </div>

        <Field label="Description">
          <textarea
            name="description"
            rows={2}
            defaultValue={editing?.description ?? ""}
            className={textareaClass}
          />
        </Field>
      </ContentEditorForm>

      <ContentTable
        rows={items}
        table="certificates"
        revalidatePath="/admin/certificates"
        getTitle={(r) => r.title}
        onEdit={(r) => setEditing(r)}
        columns={[
          { header: "Order", render: (r) => r.display_order },
          {
            header: "Certificate",
            render: (r) => (
              <div>
                <div className="font-medium text-zinc-900">{r.title}</div>
                <div className="text-xs text-zinc-500">
                  {r.issuing_organization}
                </div>
              </div>
            ),
          },
          { header: "Issued", render: (r) => r.issue_date || "—" },
        ]}
      />
    </div>
  );
}
