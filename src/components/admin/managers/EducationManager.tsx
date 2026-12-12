"use client";

import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { ContentTable } from "@/components/admin/ContentTable";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useEditingRow } from "@/components/admin/useEditingRow";
import { saveEducationAction } from "@/lib/cms/actions";
import type { CmsEducation } from "@/types/cms";

export function EducationManager({ items }: { items: CmsEducation[] }) {
  const [editing, setEditing] = useEditingRow(items);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-950">Education</h2>
        {editing ? (
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            + Add Education
          </button>
        ) : null}
      </div>

      <ContentEditorForm
        key={editing?.id ?? "new-edu"}
        title={editing ? `Edit: ${editing.degree_program}` : "Add Education Entry"}
        action={saveEducationAction}
        currentStatus={editing?.status ?? "draft"}
      >
        <input type="hidden" name="id" value={editing?.id ?? ""} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Institution" required>
            <input
              name="institution"
              required
              defaultValue={editing?.institution ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Degree / Program" required>
            <input
              name="degree_program"
              required
              defaultValue={editing?.degree_program ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <Field label="Field of Study">
            <input
              name="field_of_study"
              defaultValue={editing?.field_of_study ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Start Year">
            <input
              name="start_year"
              defaultValue={editing?.start_year ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="End Year">
            <input
              name="end_year"
              defaultValue={editing?.end_year ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="CGPA / Grade">
            <input
              name="grade_cgpa"
              defaultValue={editing?.grade_cgpa ?? ""}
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
              <span>Currently studying</span>
            </label>
          </div>
        </div>

        <ImageUploadField
          name="institution_logo_url"
          label="Institution Logo (Optional)"
          folder="education"
          defaultValue={editing?.institution_logo_url}
        />

        <Field label="Description">
          <textarea
            name="description"
            rows={3}
            defaultValue={editing?.description ?? ""}
            className={textareaClass}
          />
        </Field>

        <Field label="Academic Achievements" hint="One per line">
          <textarea
            name="achievements"
            rows={2}
            defaultValue={(editing?.achievements ?? []).join("\n")}
            className={textareaClass}
          />
        </Field>

        <Field label="Relevant Courses" hint="Comma-separated">
          <input
            name="relevant_courses"
            defaultValue={(editing?.relevant_courses ?? []).join(", ")}
            className={inputClass}
          />
        </Field>
      </ContentEditorForm>

      <ContentTable
        rows={items}
        table="education_entries"
        revalidatePath="/admin/education"
        getTitle={(r) => `${r.degree_program} — ${r.institution}`}
        onEdit={(r) => setEditing(r)}
        columns={[
          { header: "Order", render: (r) => r.display_order },
          {
            header: "Degree & Institution",
            render: (r) => (
              <div>
                <div className="font-medium text-zinc-900">{r.degree_program}</div>
                <div className="text-xs text-zinc-500">{r.institution}</div>
              </div>
            ),
          },
          {
            header: "Period",
            render: (r) =>
              `${r.start_year || "—"} – ${r.is_current ? "Present" : r.end_year || "—"}`,
          },
        ]}
      />
    </div>
  );
}
