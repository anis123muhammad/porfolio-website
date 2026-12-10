import { ExternalLink, LogOut } from "lucide-react";
import Link from "next/link";
import { PreviewButton } from "@/components/admin/PreviewButton";
import { logoutAdminAction } from "@/lib/cms/actions";

interface AdminHeaderProps {
  title: string;
  description?: string;
  adminEmail: string;
}

export function AdminHeader({
  title,
  description,
  adminEmail,
}: AdminHeaderProps) {
  return (
    <header className="flex flex-col justify-between gap-4 border-b border-zinc-200/80 bg-white px-6 py-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-zinc-950">
          {title}
        </h1>
        {description ? (
          <p className="text-xs text-zinc-500">{description}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600">
          {adminEmail}
        </span>

        <PreviewButton targetPath="/" label="Preview Drafts" />

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
        >
          <span>Live Site</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </Link>

        <form action={logoutAdminAction}>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </form>
      </div>
    </header>
  );
}
