"use client";

import { Eye } from "lucide-react";
import { enablePreviewAction } from "@/lib/cms/actions";

interface PreviewButtonProps {
  targetPath?: string;
  label?: string;
}

export function PreviewButton({
  targetPath = "/",
  label = "Preview Drafts",
}: PreviewButtonProps) {
  return (
    <form action={enablePreviewAction.bind(null, targetPath)}>
      <button
        type="submit"
        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50"
      >
        <Eye className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
        <span>{label}</span>
      </button>
    </form>
  );
}
