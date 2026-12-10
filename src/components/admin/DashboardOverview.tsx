import Link from "next/link";
import {
  Award,
  BadgeCheck,
  Briefcase,
  FileText,
  FlaskConical,
  FolderGit2,
  Plus,
} from "lucide-react";
import { EmptyState } from "@/components/admin/StateViews";
import type { DashboardSummary } from "@/lib/cms/queries";

const quickLinks = [
  { label: "Profile & Hero", href: "/admin/profile" },
  { label: "About Section", href: "/admin/about" },
  { label: "Technical Skills", href: "/admin/skills" },
  { label: "Experience", href: "/admin/experience" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Achievements", href: "/admin/achievements" },
  { label: "Research", href: "/admin/research" },
  { label: "Education", href: "/admin/education" },
  { label: "Certificates", href: "/admin/certificates" },
  { label: "Contact & Footer", href: "/admin/contact" },
  { label: "Navigation", href: "/admin/navigation" },
  { label: "Resume Manager", href: "/admin/resume" },
  { label: "Site Settings", href: "/admin/settings" },
];

export function DashboardOverview({ summary }: { summary: DashboardSummary }) {
  const stats = [
    {
      label: "Projects",
      value: summary.totalProjects,
      icon: FolderGit2,
      href: "/admin/projects",
    },
    {
      label: "Experience",
      value: summary.totalExperiences,
      icon: Briefcase,
      href: "/admin/experience",
    },
    {
      label: "Achievements",
      value: summary.totalAchievements,
      icon: Award,
      href: "/admin/achievements",
    },
    {
      label: "Certificates",
      value: summary.totalCertificates,
      icon: BadgeCheck,
      href: "/admin/certificates",
    },
    {
      label: "Research",
      value: summary.totalResearch,
      icon: FlaskConical,
      href: "/admin/research",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Counts Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-2xs transition-colors hover:border-zinc-300"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-500">
                  {stat.label}
                </span>
                <Icon className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-semibold text-zinc-950">
                {stat.value}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Published vs Draft + Quick Add */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs lg:col-span-5">
          <h2 className="text-sm font-semibold text-zinc-950">
            Publishing Status
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/50 p-4">
              <p className="text-xs font-medium text-emerald-700">Published</p>
              <p className="mt-1 text-2xl font-semibold text-emerald-900">
                {summary.publishedCount}
              </p>
            </div>
            <div className="rounded-lg border border-amber-200/80 bg-amber-50/50 p-4">
              <p className="text-xs font-medium text-amber-800">Drafts</p>
              <p className="mt-1 text-2xl font-semibold text-amber-950">
                {summary.draftCount}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs lg:col-span-7">
          <h2 className="text-sm font-semibold text-zinc-950">Quick Actions</h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              href="/admin/projects"
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white hover:bg-zinc-800"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Project</span>
            </Link>
            <Link
              href="/admin/experience"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Experience</span>
            </Link>
            <Link
              href="/admin/achievements"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Achievement</span>
            </Link>
            <Link
              href="/admin/resume"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Manage Resume PDF</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Updates & Quick Links */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs lg:col-span-7">
          <h2 className="mb-4 text-sm font-semibold text-zinc-950">
            Recent Content Updates
          </h2>
          {summary.recentUpdates.length === 0 ? (
            <EmptyState
              title="No database entries yet"
              description="Create your first project, experience, or profile entry to see recent updates here."
            />
          ) : (
            <ul className="divide-y divide-zinc-100">
              {summary.recentUpdates.map((item, idx) => (
                <li
                  key={`${item.section}-${item.title}-${idx}`}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <Link
                      href={item.href}
                      className="truncate text-sm font-medium text-zinc-900 hover:underline"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs text-zinc-500">{item.section}</p>
                  </div>
                  <span
                    className={
                      item.status === "published"
                        ? "rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700"
                        : "rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800"
                    }
                  >
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs lg:col-span-5">
          <h2 className="mb-4 text-sm font-semibold text-zinc-950">
            All Management Sections
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-white hover:text-zinc-950"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
