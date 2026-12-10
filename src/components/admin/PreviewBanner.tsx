import Link from "next/link";
import { Eye } from "lucide-react";
import { exitPreviewAction } from "@/lib/cms/actions";

export function PreviewBanner({ redirectTo = "/" }: { redirectTo?: string }) {
  return (
    <div className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-xs text-amber-950">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-medium">
          <Eye className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
          <span>
            Draft Preview Mode Active — Draft records are visible only to your
            authenticated admin session.
          </span>
        </span>
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="font-medium underline underline-offset-4 hover:text-amber-800"
          >
            Back to Admin
          </Link>
          <form action={exitPreviewAction.bind(null, redirectTo)}>
            <button
              type="submit"
              className="rounded-md border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-medium text-amber-900 hover:bg-amber-100"
            >
              Exit Preview
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
