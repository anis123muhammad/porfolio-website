"use client";

import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { ContentTable } from "@/components/admin/ContentTable";
import { useEditingRow } from "@/components/admin/useEditingRow";
import { saveSkillAction, saveSkillCategoryAction } from "@/lib/cms/actions";
import type { CmsSkill, CmsSkillCategory } from "@/types/cms";

export function SkillsManager({
  categories,
  skills,
}: {
  categories: CmsSkillCategory[];
  skills: CmsSkill[];
}) {
  const [editingCat, setEditingCat] = useEditingRow(categories);
  const [editingSkill, setEditingSkill] = useEditingRow(skills);

  const categoryMap = new Map(categories.map((c) => [c.id, c.title]));

  return (
    <div className="space-y-10">
      {/* Categories */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-zinc-950">
            Skill Categories
          </h2>
          {editingCat ? (
            <button
              type="button"
              onClick={() => setEditingCat(null)}
              className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
            >
              + New Category
            </button>
          ) : null}
        </div>

        <ContentEditorForm
          key={editingCat?.id ?? "new-cat"}
          title={editingCat ? `Edit Category: ${editingCat.title}` : "Add Skill Category"}
          action={saveSkillCategoryAction}
          currentStatus={editingCat?.status ?? "draft"}
        >
          <input type="hidden" name="id" value={editingCat?.id ?? ""} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Category Title" required>
              <input
                name="title"
                required
                defaultValue={editingCat?.title ?? ""}
                placeholder="Frontend Development"
                className={inputClass}
              />
            </Field>
            <Field label="Display Order">
              <input
                name="display_order"
                type="number"
                defaultValue={editingCat?.display_order ?? 0}
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Description">
            <textarea
              name="description"
              rows={2}
              defaultValue={editingCat?.description ?? ""}
              className={textareaClass}
            />
          </Field>
          <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
            <input
              type="checkbox"
              name="is_visible"
              defaultChecked={editingCat?.is_visible ?? true}
              className="h-4 w-4 rounded border-zinc-300"
            />
            <span>Visible on public portfolio</span>
          </label>
        </ContentEditorForm>

        <ContentTable
          rows={categories}
          table="skill_categories"
          revalidatePath="/admin/skills"
          getTitle={(row) => row.title}
          onEdit={(row) => setEditingCat(row)}
          columns={[
            { header: "Order", render: (r) => r.display_order },
            { header: "Title", render: (r) => <span className="font-medium text-zinc-900">{r.title}</span> },
            { header: "Visible", render: (r) => (r.is_visible ? "Yes" : "Hidden") },
          ]}
        />
      </div>

      {/* Individual Skills */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-zinc-950">Skills</h2>
          {editingSkill ? (
            <button
              type="button"
              onClick={() => setEditingSkill(null)}
              className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
            >
              + New Skill
            </button>
          ) : null}
        </div>

        <ContentEditorForm
          key={editingSkill?.id ?? "new-skill"}
          title={editingSkill ? `Edit Skill: ${editingSkill.name}` : "Add Skill"}
          action={saveSkillAction}
          currentStatus={editingSkill?.status ?? "draft"}
        >
          <input type="hidden" name="id" value={editingSkill?.id ?? ""} />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Category" required>
              <select
                name="category_id"
                required
                defaultValue={editingSkill?.category_id ?? categories[0]?.id ?? ""}
                className={inputClass}
              >
                <option value="" disabled>
                  Select category...
                </option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Skill Name" required>
              <input
                name="name"
                required
                defaultValue={editingSkill?.name ?? ""}
                placeholder="TypeScript"
                className={inputClass}
              />
            </Field>
            <Field label="Display Order">
              <input
                name="display_order"
                type="number"
                defaultValue={editingSkill?.display_order ?? 0}
                className={inputClass}
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Optional Icon Name">
              <input
                name="icon_name"
                defaultValue={editingSkill?.icon_name ?? ""}
                className={inputClass}
              />
            </Field>
            <Field label="Optional Proficiency Level">
              <input
                name="proficiency_level"
                defaultValue={editingSkill?.proficiency_level ?? ""}
                placeholder="Intermediate / Proficient"
                className={inputClass}
              />
            </Field>
            <Field label="Optional Short Description">
              <input
                name="short_description"
                defaultValue={editingSkill?.short_description ?? ""}
                className={inputClass}
              />
            </Field>
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
            <input
              type="checkbox"
              name="is_visible"
              defaultChecked={editingSkill?.is_visible ?? true}
              className="h-4 w-4 rounded border-zinc-300"
            />
            <span>Visible</span>
          </label>
        </ContentEditorForm>

        <ContentTable
          rows={skills}
          table="skills"
          revalidatePath="/admin/skills"
          getTitle={(row) => row.name}
          onEdit={(row) => setEditingSkill(row)}
          columns={[
            { header: "Order", render: (r) => r.display_order },
            { header: "Skill", render: (r) => <span className="font-medium text-zinc-900">{r.name}</span> },
            { header: "Category", render: (r) => categoryMap.get(r.category_id) ?? "—" },
            { header: "Visible", render: (r) => (r.is_visible ? "Yes" : "Hidden") },
          ]}
        />
      </div>
    </div>
  );
}
