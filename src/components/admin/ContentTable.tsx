"use client";

import { useState, useTransition } from "react";
import { unstable_rethrow } from "next/navigation";
import { Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import { DeleteConfirmationDialog } from "@/components/admin/DeleteConfirmationDialog";
import { PublishConfirmationDialog } from "@/components/admin/PublishConfirmationDialog";
import { EmptyState } from "@/components/admin/StateViews";
import { toast } from "@/components/admin/Toaster";
import {
  deleteRecordAction,
  togglePublishStatusAction,
  type ActionState,
} from "@/lib/cms/actions";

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
  const [publishTarget, setPublishTarget] = useState<T | null>(null);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function run(
    request: () => Promise<ActionState>,
    onSuccess?: () => void,
    onFailure?: (message: string) => void,
  ) {
    startTransition(async () => {
      let result: ActionState;
      try {
        result = await request();
      } catch (err) {
        unstable_rethrow(err);
        result = {
          ok: false,
          message: "Could not reach the server. Nothing was changed.",
        };
      }
      if (result.ok) {
        toast.success(result.message);
        onSuccess?.();
      } else {
        toast.error(result.message);
        onFailure?.(result.message);
      }
    });
  }

  if (rows.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="space-y-3">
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
                        if (row.status === "published") {
                          run(() =>
                            togglePublishStatusAction(
                              table,
                              row.id,
                              "draft",
                              revalidatePath,
                            ),
                          );
                        } else {
                          setPublishError(null);
                          setPublishTarget(row);
                        }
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
          run(
            () => deleteRecordAction(table, targetId, revalidatePath),
            () => setDeleteTarget(null),
            () => setDeleteTarget(null),
          );
        }}
      />

      <PublishConfirmationDialog
        open={Boolean(publishTarget)}
        itemLabel={publishTarget ? getTitle(publishTarget) : ""}
        pending={isPending}
        error={publishError}
        onCancel={() => setPublishTarget(null)}
        onConfirm={() => {
          if (!publishTarget) return;
          const targetId = publishTarget.id;
          setPublishError(null);
          run(
            () =>
              togglePublishStatusAction(
                table,
                targetId,
                "published",
                revalidatePath,
              ),
            () => setPublishTarget(null),
            setPublishError,
          );
        }}
      />
    </div>
  );
}
