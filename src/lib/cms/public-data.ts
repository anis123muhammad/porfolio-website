import fs from "node:fs";
import path from "node:path";
import { siteConfig } from "@/config/site";
import { portfolioData } from "@/data/portfolio";
import { isPreviewModeActive } from "@/lib/cms/preview";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import {
  createSupabasePublicClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";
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
import type { PortfolioData } from "@/types/portfolio";
import type { NavItem } from "@/types/site";

export interface PublicChromeData {
  previewMode: boolean;
  siteName: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  navItems: NavItem[];
  resumeButtonVisible: boolean;
  resumeButtonLabel: string;
  footerText: string;
  copyrightText: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
}

export interface PublicLink {
  label: string;
  url: string;
}

export interface PublicContactLinks {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  ctaUrl: string;
  additionalLinks: PublicLink[];
}

export interface PublicPortfolioBundle {
  previewMode: boolean;
  configured: boolean;
  data: PortfolioData;
  profileImageUrl: string | null;
  resumeButtonVisible: boolean;
  githubUrl: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubLabel: string;
  email: string;
  aboutVisible: boolean;
  contactVisible: boolean;
  otherSocialLinks: PublicLink[];
  contactLinks: PublicContactLinks;
}

export interface PublicResumeBundle {
  previewMode: boolean;
  hasResumePdf: boolean;
  pdfUrl: string;
  filename: string;
  buttonLabel: string;
  isVisible: boolean;
}

function logQueryErrors(results: { error: { message: string } | null }[]) {
  for (const { error } of results) {
    if (error) console.error("[cms] public query failed:", error.message);
  }
}

async function getReaderClient() {
  const previewMode = await isPreviewModeActive();
  const client = previewMode
    ? await createSupabaseServerClient()
    : createSupabasePublicClient();
  return { client, previewMode };
}

export async function getPublicChromeData(): Promise<PublicChromeData> {
  const fallback: PublicChromeData = {
    previewMode: false,
    siteName: siteConfig.name,
    shortName: siteConfig.shortName,
    metaTitle: siteConfig.title,
    metaDescription: siteConfig.description,
    navItems: siteConfig.navItems,
    resumeButtonVisible: true,
    resumeButtonLabel: "Resume",
    footerText: "Built with Next.js, TypeScript & Tailwind CSS.",
    copyrightText: "",
    githubUrl: siteConfig.social.github,
    linkedinUrl: siteConfig.social.linkedin,
    email: siteConfig.social.email,
  };

  if (!hasSupabasePublicEnv()) {
    return fallback;
  }

  const { client, previewMode } = await getReaderClient();
  if (!client) {
    return fallback;
  }

  const statuses = previewMode ? ["published", "draft"] : ["published"];

  const [settingsRes, navRes, contactRes, profileRes] = await Promise.all([
    client
      .from("site_settings")
      .select("*")
      .in("status", statuses)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    client
      .from("navigation_items")
      .select("*")
      .in("status", statuses)
      .eq("is_visible", true)
      .order("display_order", { ascending: true }),
    client
      .from("contact_settings")
      .select("*")
      .in("status", statuses)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    client
      .from("site_profile")
      .select("*")
      .in("status", statuses)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  logQueryErrors([settingsRes, navRes, contactRes, profileRes]);

  const settings = settingsRes.data as CmsSiteSettings | null;
  const navRows = (navRes.data as CmsNavigationItem[] | null) ?? [];
  const contact = contactRes.data as CmsContactSettings | null;
  const profile = profileRes.data as CmsSiteProfile | null;

  return {
    previewMode,
    siteName: settings?.site_name || profile?.full_name || fallback.siteName,
    shortName: settings?.short_name || fallback.shortName,
    metaTitle: settings?.meta_title || fallback.metaTitle,
    metaDescription: settings?.meta_description || fallback.metaDescription,
    navItems:
      navRows.length > 0
        ? navRows.map((n) => ({ label: n.label, href: n.href }))
        : fallback.navItems,
    resumeButtonVisible:
      settings?.resume_button_visible ?? fallback.resumeButtonVisible,
    resumeButtonLabel:
      settings?.resume_button_label || fallback.resumeButtonLabel,
    footerText: contact?.footer_text || fallback.footerText,
    copyrightText: contact?.copyright_text || fallback.copyrightText,
    githubUrl:
      contact?.github_url || profile?.github_url || fallback.githubUrl,
    linkedinUrl:
      contact?.linkedin_url || profile?.linkedin_url || fallback.linkedinUrl,
    email: contact?.email || profile?.email || fallback.email,
  };
}

export async function getPublicPortfolioBundle(): Promise<PublicPortfolioBundle> {
  const fallback: PublicPortfolioBundle = {
    previewMode: false,
    configured: false,
    data: portfolioData,
    profileImageUrl: null,
    resumeButtonVisible: true,
    githubUrl: siteConfig.social.github,
    linkedinUrl: siteConfig.social.linkedin,
    linkedinLabel: siteConfig.social.linkedinLabel,
    githubLabel: siteConfig.social.githubLabel,
    email: siteConfig.social.email,
    aboutVisible: true,
    contactVisible: true,
    otherSocialLinks: [],
    contactLinks: {
      email: siteConfig.social.email,
      githubUrl: siteConfig.social.github,
      linkedinUrl: siteConfig.social.linkedin,
      ctaUrl: "",
      additionalLinks: [],
    },
  };

  if (!hasSupabasePublicEnv()) {
    return fallback;
  }

  const { client, previewMode } = await getReaderClient();
  if (!client) {
    return fallback;
  }

  const statuses = previewMode ? ["published", "draft"] : ["published"];

  const [
    profileRes,
    aboutRes,
    catRes,
    skillRes,
    expRes,
    projRes,
    achRes,
    resRes,
    eduRes,
    certRes,
    contactRes,
  ] = await Promise.all([
    client
      .from("site_profile")
      .select("*")
      .in("status", statuses)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    client
      .from("about_sections")
      .select("*")
      .in("status", statuses)
      .order("display_order", { ascending: true })
      .limit(1)
      .maybeSingle(),
    client
      .from("skill_categories")
      .select("*")
      .in("status", statuses)
      .eq("is_visible", true)
      .order("display_order", { ascending: true }),
    client
      .from("skills")
      .select("*")
      .in("status", statuses)
      .eq("is_visible", true)
      .order("display_order", { ascending: true }),
    client
      .from("experiences")
      .select("*")
      .in("status", statuses)
      .order("display_order", { ascending: true }),
    client
      .from("projects")
      .select("*")
      .in("status", statuses)
      .order("is_featured", { ascending: false })
      .order("display_order", { ascending: true }),
    client
      .from("achievements")
      .select("*")
      .in("status", statuses)
      .order("display_order", { ascending: true }),
    client
      .from("research_entries")
      .select("*")
      .in("status", statuses)
      .order("display_order", { ascending: true }),
    client
      .from("education_entries")
      .select("*")
      .in("status", statuses)
      .order("display_order", { ascending: true }),
    client
      .from("certificates")
      .select("*")
      .in("status", statuses)
      .order("display_order", { ascending: true }),
    client
      .from("contact_settings")
      .select("*")
      .in("status", statuses)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  logQueryErrors([
    profileRes,
    aboutRes,
    catRes,
    skillRes,
    expRes,
    projRes,
    achRes,
    resRes,
    eduRes,
    certRes,
    contactRes,
  ]);

  const profile = profileRes.data as CmsSiteProfile | null;
  const about = aboutRes.data as CmsAboutSection | null;
  const categories = (catRes.data as CmsSkillCategory[] | null) ?? [];
  const skills = (skillRes.data as CmsSkill[] | null) ?? [];
  const experiences = (expRes.data as CmsExperience[] | null) ?? [];
  const projects = (projRes.data as CmsProject[] | null) ?? [];
  const achievements = (achRes.data as CmsAchievement[] | null) ?? [];
  const research = (resRes.data as CmsResearch[] | null) ?? [];
  const education = (eduRes.data as CmsEducation[] | null) ?? [];
  const certificates = (certRes.data as CmsCertificate[] | null) ?? [];
  const contact = contactRes.data as CmsContactSettings | null;

  const hasAnyCmsRows = Boolean(
    profile ||
      about ||
      categories.length ||
      experiences.length ||
      projects.length ||
      achievements.length ||
      research.length ||
      education.length ||
      certificates.length ||
      contact,
  );

  // If Supabase is connected but empty (no seeded/published rows yet), keep starter portfolio visible
  if (!hasAnyCmsRows && !previewMode) {
    return { ...fallback, configured: true };
  }

  const githubUrl =
    profile?.github_url || contact?.github_url || siteConfig.social.github;
  const linkedinUrl =
    profile?.linkedin_url ||
    contact?.linkedin_url ||
    siteConfig.social.linkedin;
  const email = profile?.email || contact?.email || siteConfig.social.email;

  const aboutParagraphs = about
    ? [
        about.short_bio,
        about.detailed_bio,
        ...(about.additional_paragraphs ?? []),
      ].filter(Boolean)
    : portfolioData.about.paragraphs;

  const data: PortfolioData = {
    hero: profile
      ? {
          eyebrow: profile.professional_title || portfolioData.hero.eyebrow,
          name: profile.full_name,
          role: profile.role_tagline || portfolioData.hero.role,
          summary:
            profile.short_intro ||
            profile.hero_description ||
            portfolioData.hero.summary,
          primaryCtaLabel:
            profile.primary_cta_label || portfolioData.hero.primaryCtaLabel,
          primaryCtaHref:
            profile.primary_cta_href || portfolioData.hero.primaryCtaHref,
          secondaryCtaLabel:
            profile.resume_button_label || portfolioData.hero.secondaryCtaLabel,
          secondaryCtaHref: siteConfig.resume.pageUrl,
          availabilityNote: profile.availability_note || "",
          profileImagePlaceholderLabel:
            portfolioData.hero.profileImagePlaceholderLabel,
        }
      : portfolioData.hero,

    about: about
      ? {
          eyebrow: about.eyebrow || "About",
          title: about.heading,
          paragraphs: aboutParagraphs,
          highlights:
            about.highlights && about.highlights.length > 0
              ? about.highlights
              : portfolioData.about.highlights,
        }
      : portfolioData.about,

    skillCategories: categories.map((cat) => ({
      title: cat.title,
      description: cat.description,
      skills: skills
        .filter((s) => s.category_id === cat.id)
        .map((s) => s.name),
    })),

    experiences: experiences.map((exp) => ({
      role: exp.role_title,
      organization: exp.company_name,
      location: exp.location || "Remote",
      period: `${exp.start_date || "—"} – ${exp.is_current ? "Present" : exp.end_date || "—"}`,
      type: exp.employment_type || "Role",
      summary: exp.short_overview,
      highlights: [...(exp.responsibilities ?? []), ...(exp.contributions ?? [])],
      technologies: exp.technologies ?? [],
      outcomes: exp.outcomes ?? [],
      logoUrl: exp.company_logo_url || undefined,
      images: (exp.gallery_images ?? []).filter((image) => image.url),
    })),

    projects: projects.map((proj) => ({
      title: proj.title,
      summary: proj.short_summary || proj.full_description,
      problem: proj.problem_solved || undefined,
      role: proj.role_contribution || undefined,
      stack: proj.technologies ?? [],
      thumbnailLabel: proj.title,
      imageUrl: proj.cover_image_url || undefined,
      githubUrl: proj.github_url || githubUrl,
      liveUrl: proj.live_url || undefined,
      status: proj.project_status || (proj.is_featured ? "Featured" : "Active"),
    })),

    achievements: achievements.map((ach) => ({
      title: ach.event_name,
      issuer: ach.organizer,
      date: ach.event_date || undefined,
      category: ach.category || "Achievement",
      role: ach.participation_role || undefined,
      result: ach.result_ranking || undefined,
      description: ach.description,
      linkUrl: ach.related_project_url || ach.certificate_media_url || undefined,
      linkLabel: ach.related_project ? `Project: ${ach.related_project}` : "View Details",
    })),

    research: research.map((r) => ({
      title: r.title,
      domain: r.research_area || "Research",
      status: r.research_status || "In Progress",
      summary: r.short_overview || r.full_description,
      tags: r.technologies ?? [],
      linkUrl: r.paper_url || r.repo_url || undefined,
    })),

    education: education.map((edu) => ({
      degree: edu.degree_program,
      institution: edu.institution,
      location: edu.field_of_study || "",
      period: `${edu.start_year || "—"} – ${edu.is_current ? "Present" : edu.end_year || "—"}`,
      details:
        [edu.description, edu.grade_cgpa ? `CGPA / Grade: ${edu.grade_cgpa}` : ""]
          .filter(Boolean)
          .join(" • "),
      coursework: edu.relevant_courses ?? [],
    })),

    certificates: certificates.map((cert) => ({
      title: cert.title,
      issuer: cert.issuing_organization,
      date: cert.issue_date || "",
      credentialLabel: "Verify Credential",
      credentialUrl:
        cert.credential_url ||
        cert.certificate_pdf_url ||
        cert.certificate_image_url ||
        "#",
    })),

    contact: contact
      ? {
          eyebrow: contact.eyebrow || "Contact",
          title: contact.heading,
          description: contact.intro_text,
          ctaLabel: contact.cta_text || "Send an Email",
        }
      : portfolioData.contact,

    resumePage: portfolioData.resumePage,
  };

  return {
    previewMode,
    configured: true,
    data,
    profileImageUrl: profile?.profile_image_url ?? null,
    resumeButtonVisible: profile?.resume_button_visible ?? true,
    githubUrl,
    linkedinUrl,
    linkedinLabel: "LinkedIn",
    githubLabel: githubUrl.replace(/^https?:\/\//, "") || siteConfig.social.githubLabel,
    email,
    aboutVisible: about?.is_visible ?? true,
    contactVisible: contact?.is_visible ?? true,
    otherSocialLinks: profile?.other_social_links ?? [],
    contactLinks: {
      email: contact?.email || email,
      githubUrl: contact?.github_url || githubUrl,
      linkedinUrl: contact?.linkedin_url || linkedinUrl,
      ctaUrl: contact?.cta_url ?? "",
      additionalLinks: contact?.additional_links ?? [],
    },
  };
}

export async function getPublicResumeBundle(): Promise<PublicResumeBundle> {
  const localPdfPath = siteConfig.resume.pdfUrl;
  const localExists = localPdfPath.startsWith("/")
    ? fs.existsSync(
        path.join(process.cwd(), "public", localPdfPath.replace(/^\/+/, "")),
      )
    : false;

  const fallback: PublicResumeBundle = {
    previewMode: false,
    hasResumePdf: localExists,
    pdfUrl: localPdfPath,
    filename: siteConfig.resume.downloadFilename,
    buttonLabel: portfolioData.resumePage.downloadLabel,
    isVisible: true,
  };

  if (!hasSupabasePublicEnv()) {
    return fallback;
  }

  const { client, previewMode } = await getReaderClient();
  if (!client) {
    return fallback;
  }

  const statuses = previewMode ? ["published", "draft"] : ["published"];
  const result = await client
    .from("resume_documents")
    .select("*")
    .in("status", statuses)
    .eq("is_active", true)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  logQueryErrors([result]);
  const doc = result.data as CmsResumeDocument | null;
  if (!doc || !doc.file_url) {
    return { ...fallback, previewMode };
  }

  return {
    previewMode,
    hasResumePdf: true,
    pdfUrl: doc.file_url,
    filename: doc.filename || siteConfig.resume.downloadFilename,
    buttonLabel: doc.button_label || portfolioData.resumePage.downloadLabel,
    isVisible: doc.is_visible,
  };
}
