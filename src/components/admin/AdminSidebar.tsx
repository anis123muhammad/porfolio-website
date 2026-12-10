"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BadgeCheck,
  Briefcase,
  Compass,
  FileText,
  FlaskConical,
  FolderGit2,
  GraduationCap,
  LayoutDashboard,
  Layers,
  Mail,
  Menu,
  Settings,
  User,
  UserCircle,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminNavItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Profile & Hero", href: "/admin/profile", icon: UserCircle },
  { label: "About", href: "/admin/about", icon: User },
  { label: "Skills", href: "/admin/skills", icon: Layers },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Projects", href: "/admin/projects", icon: FolderGit2 },
  { label: "Achievements", href: "/admin/achievements", icon: Award },
  { label: "Research", href: "/admin/research", icon: FlaskConical },
  { label: "Education", href: "/admin/education", icon: GraduationCap },
  { label: "Certificates", href: "/admin/certificates", icon: BadgeCheck },
  { label: "Contact & Footer", href: "/admin/contact", icon: Mail },
  { label: "Navigation", href: "/admin/navigation", icon: Compass },
  { label: "Resume Manager", href: "/admin/resume", icon: FileText },
  { label: "Site Settings", href: "/admin/settings", icon: Settings },
];

function NavList({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Admin navigation" className="space-y-1">
      {adminNavItems.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors",
              active
                ? "bg-zinc-950 text-white"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950",
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3 lg:hidden">
        <Link
          href="/admin"
          className="flex items-center gap-2 text-sm font-semibold text-zinc-950"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-950 font-mono text-xs text-white">
            MA
          </span>
          <span>Portfolio CMS</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle admin menu"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-b border-zinc-200 bg-white p-4 lg:hidden">
          <NavList
            pathname={pathname}
            onNavigate={() => setMobileOpen(false)}
          />
        </div>
      ) : null}

      <aside className="hidden w-64 shrink-0 border-r border-zinc-200/90 bg-white lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-between overflow-y-auto p-4">
          <div className="space-y-6">
            <Link
              href="/admin"
              className="flex items-center gap-2.5 px-2 pt-1 text-sm font-semibold text-zinc-950"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 font-mono text-xs text-white">
                MA
              </span>
              <div>
                <div>Portfolio CMS</div>
                <div className="font-mono text-[10px] font-normal text-zinc-500">
                  Private Admin
                </div>
              </div>
            </Link>

            <NavList pathname={pathname} />
          </div>

          <div className="border-t border-zinc-100 pt-3">
            <Link
              href="/"
              className="block rounded-lg px-3 py-2 text-xs font-medium text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
            >
              &larr; View Public Portfolio
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
