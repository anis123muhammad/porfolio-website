"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Globe, Loader2, X } from "lucide-react";
import { ErrorState } from "@/components/admin/StateViews";

interface PublishConfirmationDialogProps {
  open: boolean;
  itemLabel: string;
  pending?: boolean;
  error?: string | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export function PublishConfirmationDialog({
  open,
  itemLabel,
  pending = false,
  error,
  onCancel,
  onConfirm,
}: PublishConfirmationDialogProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) cancelRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open || pending) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, pending, onCancel]);

  if (!open) {
    return null;
  }

  // Portalled so the overlay is unaffected by the spacing of its parent form/table.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
              <Globe className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3
                id="publish-dialog-title"
                className="text-base font-semibold text-zinc-950"
              >
                Publish to Portfolio
              </h3>
              <p className="text-xs text-zinc-500">
                This content becomes visible to every visitor.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={pending}
            aria-label="Close dialog"
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 disabled:opacity-50"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm text-zinc-600">
          Publish{" "}
          <span className="font-semibold break-words text-zinc-950">
            {itemLabel}
          </span>
          ?
        </p>

        {error ? (
          <div className="mt-4">
            <ErrorState title="Publish failed" message={error} />
          </div>
        ) : null}

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            disabled={pending}
            className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={pending}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : null}
            <span>{pending ? "Publishing..." : "Confirm Publish"}</span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
