"use client";

import { Field, inputClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { ContentTable } from "@/components/admin/ContentTable";
import { useEditingRow } from "@/components/admin/useEditingRow";
import { saveNavigationItemAction } from "@/lib/cms/actions";
import type { CmsNavigationItem } from "@/types/cms";

export function NavigationManager({ items }: { items: CmsNavigationItem[] }) {
  const [editing, setEditing] = useEditingRow(items);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-950">
          Navbar Links
        </h2>
        {editing ? (
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            + New Navigation Item
          </button>
        ) : null}
      </div>

      <ContentEditorForm
        key={editing?.id ?? "new-nav"}
        title={editing ? `Edit Link: ${editing.label}` : "Add Navigation Link"}
        action={saveNavigationItemAction}
        currentStatus={editing?.status ?? "draft"}
      >
        <input type="hidden" name="id" value={editing?.id ?? ""} />
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Label" required>
            <input
              name="label"
              required
              defaultValue={editing?.label ?? ""}
              placeholder="Projects"
              className={inputClass}
            />
          </Field>
          <Field label="Target Section or URL" required>
            <input
              name="href"
              required
              defaultValue={editing?.href ?? "/#projects"}
              placeholder="/#projects"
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

        <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
          <input
            type="checkbox"
            name="is_visible"
            defaultChecked={editing?.is_visible ?? true}
            className="h-4 w-4 rounded border-zinc-300"
          />
          <span>Visible in top navbar</span>
        </label>
      </ContentEditorForm>

      <ContentTable
        rows={items}
        table="navigation_items"
        revalidatePath="/admin/navigation"
        getTitle={(r) => r.label}
        onEdit={(r) => setEditing(r)}
        columns={[
          { header: "Order", render: (r) => r.display_order },
          { header: "Label", render: (r) => <span className="font-medium text-zinc-900">{r.label}</span> },
          { header: "Target", render: (r) => <span className="font-mono text-xs">{r.href}</span> },
          { header: "Visible", render: (r) => (r.is_visible ? "Yes" : "Hidden") },
        ]}
      />
    </div>
  );
}
