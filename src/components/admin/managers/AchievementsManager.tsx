"use client";

import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { ContentTable } from "@/components/admin/ContentTable";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useEditingRow } from "@/components/admin/useEditingRow";
import { saveAchievementAction } from "@/lib/cms/actions";
import type { CmsAchievement } from "@/types/cms";

export function AchievementsManager({ items }: { items: CmsAchievement[] }) {
  const [editing, setEditing] = useEditingRow(items);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-950">
          Achievements &amp; Hackathons
        </h2>
        {editing ? (
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            + Add Achievement
          </button>
        ) : null}
      </div>

      <ContentEditorForm
        key={editing?.id ?? "new-ach"}
        title={
          editing ? `Edit Achievement: ${editing.event_name}` : "Add Achievement"
        }
        action={saveAchievementAction}
        currentStatus={editing?.status ?? "draft"}
      >
        <input type="hidden" name="id" value={editing?.id ?? ""} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Event / Competition Name" required>
            <input
              name="event_name"
              required
              defaultValue={editing?.event_name ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Organizer">
            <input
              name="organizer"
              defaultValue={editing?.organizer ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <Field label="Category">
            <input
              name="category"
              defaultValue={editing?.category ?? "Hackathon"}
              className={inputClass}
            />
          </Field>
          <Field label="Participation Role">
            <input
              name="participation_role"
              defaultValue={editing?.participation_role ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Result / Ranking">
            <input
              name="result_ranking"
              defaultValue={editing?.result_ranking ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Event Date">
            <input
              name="event_date"
              defaultValue={editing?.event_date ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Achievement Description">
          <textarea
            name="description"
            rows={3}
            defaultValue={editing?.description ?? ""}
            className={textareaClass}
          />
        </Field>

        <ImageUploadField
          name="certificate_media_url"
          label="Certificate Image (Optional)"
          folder="achievements"
          defaultValue={editing?.certificate_media_url}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Related Project Name">
            <input
              name="related_project"
              defaultValue={editing?.related_project ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Related Project / Certificate URL">
            <input
              name="related_project_url"
              defaultValue={editing?.related_project_url ?? ""}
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
        table="achievements"
        revalidatePath="/admin/achievements"
        getTitle={(r) => r.event_name}
        onEdit={(r) => setEditing(r)}
        columns={[
          { header: "Order", render: (r) => r.display_order },
          {
            header: "Event",
            render: (r) => (
              <div>
                <div className="font-medium text-zinc-900">{r.event_name}</div>
                <div className="text-xs text-zinc-500">{r.organizer}</div>
              </div>
            ),
          },
          { header: "Result", render: (r) => r.result_ranking || "—" },
          { header: "Date", render: (r) => r.event_date || "—" },
        ]}
      />
    </div>
  );
}
