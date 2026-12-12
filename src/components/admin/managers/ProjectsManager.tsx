"use client";

import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { ContentTable } from "@/components/admin/ContentTable";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useEditingRow } from "@/components/admin/useEditingRow";
import { saveProjectAction } from "@/lib/cms/actions";
import type { CmsProject } from "@/types/cms";

export function ProjectsManager({ projects }: { projects: CmsProject[] }) {
  const [editing, setEditing] = useEditingRow(projects);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-950">Projects</h2>
        {editing ? (
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            + Add Project
          </button>
        ) : null}
      </div>

      <ContentEditorForm
        key={editing?.id ?? "new-project"}
        title={editing ? `Edit Project: ${editing.title}` : "Add Project"}
        action={saveProjectAction}
        currentStatus={editing?.status ?? "draft"}
      >
        <input type="hidden" name="id" value={editing?.id ?? ""} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Project Title" required>
            <input
              name="title"
              required
              defaultValue={editing?.title ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Slug" hint="Auto-generated from title if left blank">
            <input
              name="slug"
              defaultValue={editing?.slug ?? ""}
              placeholder="my-project-slug"
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Short Summary">
          <textarea
            name="short_summary"
            rows={2}
            defaultValue={editing?.short_summary ?? ""}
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
          <Field label="Problem Being Solved">
            <textarea
              name="problem_solved"
              rows={2}
              defaultValue={editing?.problem_solved ?? ""}
              className={textareaClass}
            />
          </Field>
          <Field label="Solution">
            <textarea
              name="solution"
              rows={2}
              defaultValue={editing?.solution ?? ""}
              className={textareaClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="My Role / Contribution">
            <input
              name="role_contribution"
              defaultValue={editing?.role_contribution ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Technologies Used" hint="Comma-separated">
            <input
              name="technologies"
              defaultValue={(editing?.technologies ?? []).join(", ")}
              placeholder="Next.js, TypeScript, Supabase"
              className={inputClass}
            />
          </Field>
        </div>

        <ImageUploadField
          name="cover_image_url"
          label="Project Cover Image"
          folder="projects"
          defaultValue={editing?.cover_image_url}
        />

        <Field label="Gallery Image URLs (Optional)" hint="One URL per line">
          <textarea
            name="gallery_images"
            rows={2}
            defaultValue={(editing?.gallery_images ?? []).join("\n")}
            className={textareaClass}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="GitHub Repository URL">
            <input
              name="github_url"
              defaultValue={editing?.github_url ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Live Demo URL">
            <input
              name="live_url"
              defaultValue={editing?.live_url ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Documentation URL (Optional)">
            <input
              name="docs_url"
              defaultValue={editing?.docs_url ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Video URL (Optional)">
            <input
              name="video_url"
              defaultValue={editing?.video_url ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Project Status Label">
            <input
              name="project_status"
              defaultValue={editing?.project_status ?? "Active"}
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
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
              <input
                type="checkbox"
                name="is_featured"
                defaultChecked={editing?.is_featured ?? false}
                className="h-4 w-4 rounded border-zinc-300"
              />
              <span>Featured Project</span>
            </label>
          </div>
        </div>
      </ContentEditorForm>

      <ContentTable
        rows={projects}
        table="projects"
        revalidatePath="/admin/projects"
        getTitle={(r) => r.title}
        onEdit={(r) => setEditing(r)}
        columns={[
          { header: "Order", render: (r) => r.display_order },
          {
            header: "Project",
            render: (r) => (
              <div>
                <div className="font-medium text-zinc-900">{r.title}</div>
                <div className="font-mono text-xs text-zinc-500">{r.slug}</div>
              </div>
            ),
          },
          { header: "Featured", render: (r) => (r.is_featured ? "Yes" : "No") },
          { header: "Stage", render: (r) => r.project_status },
        ]}
      />
    </div>
  );
}
