"use client";

import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { ContentTable } from "@/components/admin/ContentTable";
import { useEditingRow } from "@/components/admin/useEditingRow";
import { saveResearchAction } from "@/lib/cms/actions";
import type { CmsResearch } from "@/types/cms";

export function ResearchManager({ items }: { items: CmsResearch[] }) {
  const [editing, setEditing] = useEditingRow(items);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-950">
          Research Entries
        </h2>
        {editing ? (
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            + Add Research
          </button>
        ) : null}
      </div>

      <ContentEditorForm
        key={editing?.id ?? "new-research"}
        title={editing ? `Edit Research: ${editing.title}` : "Add Research Entry"}
        action={saveResearchAction}
        currentStatus={editing?.status ?? "draft"}
      >
        <input type="hidden" name="id" value={editing?.id ?? ""} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Research Title" required>
            <input
              name="title"
              required
              defaultValue={editing?.title ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Slug" hint="Auto-generated if left blank">
            <input
              name="slug"
              defaultValue={editing?.slug ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Research Area">
            <input
              name="research_area"
              defaultValue={editing?.research_area ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Research Status">
            <input
              name="research_status"
              defaultValue={editing?.research_status ?? "In Progress"}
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

        <Field label="Short Overview">
          <textarea
            name="short_overview"
            rows={2}
            defaultValue={editing?.short_overview ?? ""}
            className={textareaClass}
          />
        </Field>

        <Field label="Full Description">
          <textarea
            name="full_description"
            rows={3}
            defaultValue={editing?.full_description ?? ""}
            className={textareaClass}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Problem Statement">
            <textarea
              name="problem_statement"
              rows={2}
              defaultValue={editing?.problem_statement ?? ""}
              className={textareaClass}
            />
          </Field>
          <Field label="Methodology">
            <textarea
              name="methodology"
              rows={2}
              defaultValue={editing?.methodology ?? ""}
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
          <Field label="Dataset Description">
            <input
              name="dataset_description"
              defaultValue={editing?.dataset_description ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Collaborators" hint="Comma-separated">
            <input
              name="collaborators"
              defaultValue={(editing?.collaborators ?? []).join(", ")}
              className={inputClass}
            />
          </Field>
          <Field label="Supervisor">
            <input
              name="supervisor"
              defaultValue={editing?.supervisor ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Publication / Paper URL">
            <input
              name="paper_url"
              defaultValue={editing?.paper_url ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Project Repository URL">
            <input
              name="repo_url"
              defaultValue={editing?.repo_url ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Related Image URLs (Optional)" hint="One URL per line">
          <textarea
            name="related_images"
            rows={2}
            defaultValue={(editing?.related_images ?? []).join("\n")}
            className={textareaClass}
          />
        </Field>
      </ContentEditorForm>

      <ContentTable
        rows={items}
        table="research_entries"
        revalidatePath="/admin/research"
        getTitle={(r) => r.title}
        onEdit={(r) => setEditing(r)}
        columns={[
          { header: "Order", render: (r) => r.display_order },
          {
            header: "Research Title",
            render: (r) => (
              <div>
                <div className="font-medium text-zinc-900">{r.title}</div>
                <div className="text-xs text-zinc-500">{r.research_area}</div>
              </div>
            ),
          },
          { header: "Stage", render: (r) => r.research_status },
        ]}
      />
    </div>
  );
}
