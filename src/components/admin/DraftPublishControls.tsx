"use client";

import { useState } from "react";
import { CheckCircle2, Globe, Save } from "lucide-react";

interface DraftPublishControlsProps {
  currentStatus?: "draft" | "published";
  pending?: boolean;
  confirmPublish?: boolean;
}

export function DraftPublishControls({
  currentStatus = "draft",
  pending = false,
  confirmPublish = true,
}: DraftPublishControlsProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-5">
      <div className="flex items-center gap-2 text-xs text-zinc-500">
        <span>Current status:</span>
        <span
          className={
            currentStatus === "published"
              ? "inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700"
              : "inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-medium text-amber-800"
          }
        >
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          {currentStatus === "published" ? "Published" : "Draft"}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="submit"
          name="intent"
          value="draft"
          disabled={pending}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 disabled:opacity-50"
        >
          <Save className="h-4 w-4 text-zinc-600" aria-hidden="true" />
          <span>{pending ? "Saving..." : "Save as Draft"}</span>
        </button>

        {confirmPublish && !confirming ? (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            disabled={pending}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>Publish</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            {confirmPublish ? (
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100"
              >
                Cancel
              </button>
            ) : null}
            <button
              type="submit"
              name="intent"
              value="published"
              disabled={pending}
              onClick={() => setConfirming(false)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800 disabled:opacity-50"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>{confirmPublish ? "Confirm Publish" : "Publish"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
