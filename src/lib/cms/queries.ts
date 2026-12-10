import { requireAdmin } from "@/lib/auth/admin";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  CmsAboutSection,
  CmsAchievement,
  CmsCertificate,
  CmsContactSettings,
  CmsEducation,
  CmsExperience,
  CmsNavigationItem,
  CmsProject,
  CmsResearch,
  CmsResumeDocument,
  CmsSiteProfile,
  CmsSiteSettings,
  CmsSkill,
  CmsSkillCategory,
} from "@/types/cms";

export interface RecentUpdateItem {
  section: string;
  title: string;
  status: "draft" | "published";
  updatedAt: string;
  href: string;
}

export interface DashboardSummary {
  configured: boolean;
  totalProjects: number;
  totalExperiences: number;
  totalAchievements: number;
  totalCertificates: number;
  totalResearch: number;
  publishedCount: number;
  draftCount: number;
  recentUpdates: RecentUpdateItem[];
}

export async function getAdminTableRows<T>(
  table: string,
  orderBy = "display_order",
  ascending = true,
): Promise<T[]> {
  await requireAdmin();
  if (!hasSupabasePublicEnv()) {
    return [];
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order(orderBy, { ascending });

  if (error || !data) {
    return [];
  }

  return data as T[];
}

export async function getAdminSingletonRow<T>(table: string): Promise<T | null> {
  await requireAdmin();
  if (!hasSupabasePublicEnv()) {
    return null;
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return data as T;
}

export async function getAdminDashboardSummary(): Promise<DashboardSummary> {
  await requireAdmin();
  if (!hasSupabasePublicEnv()) {
    return {
      configured: false,
      totalProjects: 0,
      totalExperiences: 0,
      totalAchievements: 0,
      totalCertificates: 0,
      totalResearch: 0,
      publishedCount: 0,
      draftCount: 0,
      recentUpdates: [],
    };
  }

  const [
    profiles,
    abouts,
    categories,
    skills,
    experiences,
    projects,
    achievements,
    research,
    education,
    certificates,
    contacts,
    navItems,
    resumes,
    settings,
  ] = await Promise.all([
    getAdminTableRows<CmsSiteProfile>("site_profile", "updated_at", false),
    getAdminTableRows<CmsAboutSection>("about_sections", "updated_at", false),
    getAdminTableRows<CmsSkillCategory>("skill_categories", "updated_at", false),
    getAdminTableRows<CmsSkill>("skills", "updated_at", false),
    getAdminTableRows<CmsExperience>("experiences", "updated_at", false),
    getAdminTableRows<CmsProject>("projects", "updated_at", false),
    getAdminTableRows<CmsAchievement>("achievements", "updated_at", false),
    getAdminTableRows<CmsResearch>("research_entries", "updated_at", false),
    getAdminTableRows<CmsEducation>("education_entries", "updated_at", false),
    getAdminTableRows<CmsCertificate>("certificates", "updated_at", false),
    getAdminTableRows<CmsContactSettings>("contact_settings", "updated_at", false),
    getAdminTableRows<CmsNavigationItem>("navigation_items", "updated_at", false),
    getAdminTableRows<CmsResumeDocument>("resume_documents", "updated_at", false),
    getAdminTableRows<CmsSiteSettings>("site_settings", "updated_at", false),
  ]);

  const allStatuses = [
    ...profiles,
    ...abouts,
    ...categories,
    ...skills,
    ...experiences,
    ...projects,
    ...achievements,
    ...research,
    ...education,
    ...certificates,
    ...contacts,
    ...navItems,
    ...resumes,
    ...settings,
  ];

  const publishedCount = allStatuses.filter(
    (item) => item.status === "published",
  ).length;
  const draftCount = allStatuses.filter(
    (item) => item.status === "draft",
  ).length;

  const recentUpdates: RecentUpdateItem[] = [
    ...projects.map((p) => ({
      section: "Projects",
      title: p.title,
      status: p.status,
      updatedAt: p.updated_at,
      href: "/admin/projects",
    })),
    ...experiences.map((e) => ({
      section: "Experience",
      title: `${e.role_title} — ${e.company_name}`,
      status: e.status,
      updatedAt: e.updated_at,
      href: "/admin/experience",
    })),
    ...achievements.map((a) => ({
      section: "Achievements",
      title: a.event_name,
      status: a.status,
      updatedAt: a.updated_at,
      href: "/admin/achievements",
    })),
    ...research.map((r) => ({
      section: "Research",
      title: r.title,
      status: r.status,
      updatedAt: r.updated_at,
      href: "/admin/research",
    })),
    ...certificates.map((c) => ({
      section: "Certificates",
      title: c.title,
      status: c.status,
      updatedAt: c.updated_at,
      href: "/admin/certificates",
    })),
  ]
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
    .slice(0, 8);

  return {
    configured: true,
    totalProjects: projects.length,
    totalExperiences: experiences.length,
    totalAchievements: achievements.length,
    totalCertificates: certificates.length,
    totalResearch: research.length,
    publishedCount,
    draftCount,
    recentUpdates,
  };
}
