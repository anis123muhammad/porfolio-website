"use client";

import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { ContentTable } from "@/components/admin/ContentTable";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useEditingRow } from "@/components/admin/useEditingRow";
import { saveExperienceAction } from "@/lib/cms/actions";
import type { CmsExperience } from "@/types/cms";

export function ExperienceManager({ items }: { items: CmsExperience[] }) {
  const [editing, setEditing] = useEditingRow(items);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-950">
          Experience Entries
        </h2>
        {editing ? (
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            + Add Experience
          </button>
        ) : null}
      </div>

      <ContentEditorForm
        key={editing?.id ?? "new-exp"}
        title={
          editing
            ? `Edit Experience: ${editing.role_title}`
            : "Add Experience Entry"
        }
        action={saveExperienceAction}
        currentStatus={editing?.status ?? "draft"}
      >
        <input type="hidden" name="id" value={editing?.id ?? ""} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company Name" required>
            <input
              name="company_name"
              required
              defaultValue={editing?.company_name ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Role / Title" required>
            <input
              name="role_title"
              required
              defaultValue={editing?.role_title ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <Field label="Employment Type">
            <input
              name="employment_type"
              defaultValue={editing?.employment_type ?? "Internship"}
              className={inputClass}
            />
          </Field>
          <Field label="Location">
            <input
              name="location"
              defaultValue={editing?.location ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Start Date">
            <input
              name="start_date"
              defaultValue={editing?.start_date ?? ""}
              placeholder="Jun 2025"
              className={inputClass}
            />
          </Field>
          <Field label="End Date">
            <input
              name="end_date"
              defaultValue={editing?.end_date ?? ""}
              placeholder="Sep 2025"
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Display Order">
            <input
              name="display_order"
              type="number"
              defaultValue={editing?.display_order ?? 0}
              className={inputClass}
            />
          </Field>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
              <input
                type="checkbox"
                name="is_current"
                defaultChecked={editing?.is_current ?? false}
                className="h-4 w-4 rounded border-zinc-300"
              />
              <span>Currently working here</span>
            </label>
          </div>
        </div>

        <ImageUploadField
          name="company_logo_url"
          label="Company Logo (Optional)"
          folder="experience"
          defaultValue={editing?.company_logo_url}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2].map((slot) => {
            const image = editing?.gallery_images?.[slot - 1];
            return (
              <div key={slot} className="space-y-3">
                <ImageUploadField
                  name={`gallery_url_${slot}`}
                  label={`Related Image ${slot} (Optional)`}
                  folder="experience"
                  defaultValue={image?.url}
                />
                <Field label={`Image ${slot} Caption`}>
                  <input
                    name={`gallery_caption_${slot}`}
                    defaultValue={image?.caption ?? ""}
                    placeholder="Internship certificate"
                    maxLength={120}
                    className={inputClass}
                  />
                </Field>
              </div>
            );
          })}
        </div>

        <Field label="Short Overview">
          <textarea
            name="short_overview"
            rows={2}
            defaultValue={editing?.short_overview ?? ""}
            className={textareaClass}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Responsibilities" hint="One per line">
            <textarea
              name="responsibilities"
              rows={4}
              defaultValue={(editing?.responsibilities ?? []).join("\n")}
              className={textareaClass}
            />
          </Field>
          <Field label="Contributions" hint="One per line">
            <textarea
              name="contributions"
              rows={4}
              defaultValue={(editing?.contributions ?? []).join("\n")}
              className={textareaClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Technologies" hint="Comma-separated">
            <input
              name="technologies"
              defaultValue={(editing?.technologies ?? []).join(", ")}
              className={inputClass}
            />
          </Field>
          <Field label="Related Projects" hint="Comma-separated">
            <input
              name="related_projects"
              defaultValue={(editing?.related_projects ?? []).join(", ")}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Outcomes" hint="One per line">
          <textarea
            name="outcomes"
            rows={3}
            defaultValue={(editing?.outcomes ?? []).join("\n")}
            className={textareaClass}
          />
        </Field>

        <Field label="Additional Details (Optional)">
          <textarea
            name="additional_details"
            rows={2}
            defaultValue={editing?.additional_details ?? ""}
            className={textareaClass}
          />
        </Field>
      </ContentEditorForm>

      <ContentTable
        rows={items}
        table="experiences"
        revalidatePath="/admin/experience"
        getTitle={(r) => `${r.role_title} (${r.company_name})`}
        onEdit={(r) => setEditing(r)}
        columns={[
          { header: "Order", render: (r) => r.display_order },
          {
            header: "Role & Company",
            render: (r) => (
              <div>
                <div className="font-medium text-zinc-900">{r.role_title}</div>
                <div className="text-xs text-zinc-500">{r.company_name}</div>
              </div>
            ),
          },
          {
            header: "Duration",
            render: (r) =>
              `${r.start_date || "—"} – ${r.is_current ? "Present" : r.end_date || "—"}`,
          },
        ]}
      />
    </div>
  );
}
