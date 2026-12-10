"use client";

import { useState, useTransition } from "react";
import { Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import { DeleteConfirmationDialog } from "@/components/admin/DeleteConfirmationDialog";
import { EmptyState } from "@/components/admin/StateViews";
import { deleteRecordAction, togglePublishStatusAction } from "@/lib/cms/actions";

export interface ContentTableColumn<T> {
  header: string;
  render: (row: T) => React.ReactNode;
}

interface ContentTableProps<T extends { id: string; status: "draft" | "published"; display_order?: number }> {
  rows: T[];
  table: string;
  revalidatePath: string;
  columns: ContentTableColumn<T>[];
  getTitle: (row: T) => string;
  onEdit?: (row: T) => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function ContentTable<
  T extends { id: string; status: "draft" | "published"; display_order?: number },
>({
  rows,
  table,
  revalidatePath,
  columns,
  getTitle,
  onEdit,
  emptyTitle = "No entries yet",
  emptyDescription = "Use the editor form to create your first entry.",
}: ContentTableProps<T>) {
  const [deleteTarget, setDeleteTarget] = useState<T | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (rows.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="space-y-3">
      {feedback ? (
        <p className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-700">
          {feedback}
        </p>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-zinc-200/90 bg-white shadow-2xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200/80 bg-zinc-50/70 text-xs font-medium text-zinc-500">
              {columns.map((col) => (
                <th key={col.header} className="px-4 py-3">
                  {col.header}
                </th>
              ))}
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-zinc-50/60">
                {columns.map((col) => (
                  <td key={col.header} className="px-4 py-3 text-zinc-700">
                    {col.render(row)}
                  </td>
                ))}
                <td className="px-4 py-3">
                  <span
                    className={
                      row.status === "published"
                        ? "inline-flex rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700"
                        : "inline-flex rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800"
                    }
                  >
                    {row.status === "published" ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    {onEdit ? (
                      <button
                        type="button"
                        onClick={() => onEdit(row)}
                        title="Edit"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ) : null}

                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => {
                        const next =
                          row.status === "published" ? "draft" : "published";
                        startTransition(async () => {
                          const res = await togglePublishStatusAction(
                            table,
                            row.id,
                            next,
                            revalidatePath,
                          );
                          setFeedback(res.message);
                        });
                      }}
                      title={
                        row.status === "published" ? "Unpublish" : "Publish"
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 disabled:opacity-50"
                    >
                      {row.status === "published" ? (
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => setDeleteTarget(row)}
                      title="Delete"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-red-600 hover:border-red-200 hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DeleteConfirmationDialog
        open={Boolean(deleteTarget)}
        itemLabel={deleteTarget ? getTitle(deleteTarget) : ""}
        pending={isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return;
          const targetId = deleteTarget.id;
          startTransition(async () => {
            const res = await deleteRecordAction(
              table,
              targetId,
              revalidatePath,
            );
            setFeedback(res.message);
            setDeleteTarget(null);
          });
        }}
      />
    </div>
  );
}
