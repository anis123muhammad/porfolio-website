"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import {
  checkLoginRateLimit,
  clearLoginRateLimit,
  recordFailedLogin,
} from "@/lib/auth/rate-limit";
import { clearPreviewCookie, enablePreviewCookie } from "@/lib/cms/preview";
import { removeUnusedExperienceImages } from "@/lib/cms/storage-cleanup";
import {
  assertValidUrlField,
  getBoolField,
  getIntField,
  getRequiredStringField,
  getStatusField,
  getStringField,
  parseCommaList,
  parseLineList,
  toSlug,
} from "@/lib/cms/validation";
import {
  getConfiguredAdminEmail,
  hasSupabasePublicEnv,
} from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { CmsExperience } from "@/types/cms";

export interface ActionState {
  ok: boolean;
  message: string;
}

const ALLOWED_TABLES = new Set([
  "site_profile",
  "about_sections",
  "skill_categories",
  "skills",
  "experiences",
  "projects",
  "achievements",
  "research_entries",
  "education_entries",
  "certificates",
  "contact_settings",
  "navigation_items",
  "resume_documents",
  "site_settings",
]);

function revalidatePortfolio(paths: string[] = []) {
  revalidatePath("/");
  revalidatePath("/resume");
  revalidatePath("/admin");
  paths.forEach((p) => revalidatePath(p));
}

const NOT_APPLIED =
  "No record was changed. It may have been deleted, or your account lacks write access.";

const CLEANUP_FAILED = "An unused image could not be removed from storage.";

function experienceImageUrls(
  row: Pick<CmsExperience, "company_logo_url" | "gallery_images">,
): string[] {
  return [
    row.company_logo_url,
    ...(row.gallery_images ?? []).map((image) => image.url),
  ].filter((url): url is string => Boolean(url));
}

type ServerClient = NonNullable<
  Awaited<ReturnType<typeof createSupabaseServerClient>>
>;

/**
 * Insert or update one row. RLS turns a forbidden or stale update into a silent
 * no-op, so the affected row is requested back and its absence is an error.
 */
async function writeRow(
  supabase: ServerClient,
  table: string,
  id: string,
  payload: Record<string, unknown>,
): Promise<{ id: string; error: { message: string } | null }> {
  const { data, error } = id
    ? await supabase.from(table).update(payload).eq("id", id).select("id")
    : await supabase.from(table).insert(payload).select("id");

  if (error) {
    return {
      id,
      error:
        error.code === "23505"
          ? { message: "Another entry already uses this slug." }
          : error,
    };
  }
  if (!data?.length) {
    return { id, error: { message: NOT_APPLIED } };
  }
  return { id: data[0].id as string, error: null };
}

export async function loginAdminAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!hasSupabasePublicEnv()) {
    return {
      ok: false,
      message:
        "Supabase environment variables are missing. Configure .env.local first.",
    };
  }

  const email = getStringField(formData, "email").toLowerCase();
  const password = getStringField(formData, "password");

  if (!email || !password) {
    return { ok: false, message: "Email and password are required." };
  }

  const hdrs = await headers();
  const ip = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rateKey = `${ip}:${email}`;
  const rate = checkLoginRateLimit(rateKey);

  if (!rate.allowed) {
    return {
      ok: false,
      message: `Too many login attempts. Please wait ${rate.retryAfterSeconds} seconds and try again.`,
    };
  }

  const configuredAdminEmail = getConfiguredAdminEmail();
  if (configuredAdminEmail && email !== configuredAdminEmail) {
    recordFailedLogin(rateKey);
    return {
      ok: false,
      message: "Invalid credentials or unauthorized admin account.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, message: "Supabase client could not be initialized." };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    recordFailedLogin(rateKey);
    return {
      ok: false,
      message: "Invalid email or password.",
    };
  }

  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.user.id)
    .eq("role", "admin")
    .maybeSingle();

  if (!adminRow) {
    await supabase.auth.signOut();
    recordFailedLogin(rateKey);
    return {
      ok: false,
      message: "This account is not authorized for admin access.",
    };
  }

  clearLoginRateLimit(rateKey);
  redirect("/admin");
}

export async function logoutAdminAction(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  await clearPreviewCookie();
  redirect("/admin/login");
}

export async function enablePreviewAction(redirectTo = "/"): Promise<void> {
  const admin = await requireAdmin();
  await enablePreviewCookie(admin.userId);
  redirect(redirectTo);
}

export async function exitPreviewAction(redirectTo = "/"): Promise<void> {
  await clearPreviewCookie();
  redirect(redirectTo);
}

export async function togglePublishStatusAction(
  table: string,
  id: string,
  nextStatus: "draft" | "published",
  path: string,
): Promise<ActionState> {
  try {
    await requireAdmin();
    if (!ALLOWED_TABLES.has(table)) {
      return { ok: false, message: "Invalid content table." };
    }
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return { ok: false, message: "Supabase is not configured." };
    }

    const { error } = await writeRow(supabase, table, id, {
      status: nextStatus,
    });

    if (error) {
      return { ok: false, message: error.message };
    }

    revalidatePortfolio([path]);
    return {
      ok: true,
      message:
        nextStatus === "published"
          ? "Item published to portfolio."
          : "Item moved to draft.",
    };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to update status.",
    };
  }
}

export async function deleteRecordAction(
  table: string,
  id: string,
  path: string,
): Promise<ActionState> {
  try {
    await requireAdmin();
    if (!ALLOWED_TABLES.has(table)) {
      return { ok: false, message: "Invalid content table." };
    }
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return { ok: false, message: "Supabase is not configured." };
    }

    const { data, error } = await supabase
      .from(table)
      .delete()
      .eq("id", id)
      .select("*");
    if (error) {
      return { ok: false, message: error.message };
    }
    if (!data?.length) {
      return { ok: false, message: NOT_APPLIED };
    }

    let cleaned = true;
    if (table === "experiences") {
      cleaned = await removeUnusedExperienceImages(
        supabase,
        ALLOWED_TABLES,
        experienceImageUrls(data[0] as CmsExperience),
      );
    }

    revalidatePortfolio([path]);
    return {
      ok: true,
      message: cleaned
        ? "Record deleted."
        : `Record deleted. ${CLEANUP_FAILED}`,
    };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to delete record.",
    };
  }
}

export async function saveSiteProfileAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const fullName = getRequiredStringField(formData, "full_name", "Full name");
    const githubUrl = getStringField(formData, "github_url");
    const linkedinUrl = getStringField(formData, "linkedin_url");
    const primaryCtaHref = getStringField(
      formData,
      "primary_cta_href",
      "#projects",
    );
    const profileImageUrl = getStringField(formData, "profile_image_url");

    assertValidUrlField(githubUrl, "GitHub URL");
    assertValidUrlField(linkedinUrl, "LinkedIn URL");
    assertValidUrlField(primaryCtaHref, "Primary CTA destination");
    if (profileImageUrl) assertValidUrlField(profileImageUrl, "Profile image");

    const otherLinksRaw = parseLineList(formData.get("other_social_links"));
    const otherSocialLinks = otherLinksRaw.map((line) => {
      const [label, url] = line.split("|").map((s) => s.trim());
      return { label: label || "Link", url: url || "#" };
    });

    const payload = {
      full_name: fullName,
      professional_title: getStringField(formData, "professional_title"),
      role_tagline: getStringField(formData, "role_tagline"),
      short_intro: getStringField(formData, "short_intro"),
      hero_description: getStringField(formData, "hero_description"),
      profile_image_url: profileImageUrl || null,
      resume_button_visible: getBoolField(formData, "resume_button_visible"),
      resume_button_label: getStringField(
        formData,
        "resume_button_label",
        "Resume",
      ),
      primary_cta_label: getStringField(
        formData,
        "primary_cta_label",
        "View Projects",
      ),
      primary_cta_href: primaryCtaHref,
      github_url: githubUrl,
      linkedin_url: linkedinUrl,
      email: getStringField(formData, "email"),
      other_social_links: otherSocialLinks,
      availability_note: getStringField(formData, "availability_note"),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "site_profile", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/profile"]);
    return { ok: true, message: "Profile saved successfully." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save profile.",
    };
  }
}

export async function saveAboutSectionAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const heading = getRequiredStringField(formData, "heading", "Heading");

    const highlights = parseLineList(formData.get("highlights")).map((line) => {
      const [label, value] = line.split("|").map((s) => s.trim());
      return { label: label || "Focus", value: value || "" };
    });

    const payload = {
      eyebrow: getStringField(formData, "eyebrow", "About"),
      heading,
      short_bio: getStringField(formData, "short_bio"),
      detailed_bio: getStringField(formData, "detailed_bio"),
      professional_focus: getStringField(formData, "professional_focus"),
      interests: parseCommaList(formData.get("interests")),
      additional_paragraphs: parseLineList(
        formData.get("additional_paragraphs"),
      ),
      highlights,
      is_visible: getBoolField(formData, "is_visible"),
      display_order: getIntField(formData, "display_order", 0),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "about_sections", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/about"]);
    return { ok: true, message: "About section saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save About.",
    };
  }
}

export async function saveSkillCategoryAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const payload = {
      title: getRequiredStringField(formData, "title", "Category title"),
      description: getStringField(formData, "description"),
      is_visible: getBoolField(formData, "is_visible"),
      display_order: getIntField(formData, "display_order", 0),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "skill_categories", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/skills"]);
    return { ok: true, message: "Skill category saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save category.",
    };
  }
}

export async function saveSkillAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const payload = {
      category_id: getRequiredStringField(formData, "category_id", "Category"),
      name: getRequiredStringField(formData, "name", "Skill name"),
      icon_name: getStringField(formData, "icon_name") || null,
      proficiency_level: getStringField(formData, "proficiency_level") || null,
      short_description: getStringField(formData, "short_description") || null,
      is_visible: getBoolField(formData, "is_visible"),
      display_order: getIntField(formData, "display_order", 0),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "skills", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/skills"]);
    return { ok: true, message: "Skill saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save skill.",
    };
  }
}

export async function saveExperienceAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const companyLogo = getStringField(formData, "company_logo_url");
    if (companyLogo) assertValidUrlField(companyLogo, "Company logo URL");

    const gallery = [1, 2].flatMap((slot) => {
      const url = getStringField(formData, `gallery_url_${slot}`);
      if (!url) return [];
      assertValidUrlField(url, `Related image ${slot} URL`);
      const caption = getStringField(formData, `gallery_caption_${slot}`);
      return [{ url, caption }];
    });

    // Read first, to know which files this save stops using.
    let previous: CmsExperience | null = null;
    if (id) {
      const current = await supabase
        .from("experiences")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (current.error) return { ok: false, message: current.error.message };
      previous = current.data as CmsExperience | null;
    }

    const payload = {
      company_name: getRequiredStringField(
        formData,
        "company_name",
        "Company name",
      ),
      company_logo_url: companyLogo || null,
      role_title: getRequiredStringField(formData, "role_title", "Role title"),
      employment_type: getStringField(formData, "employment_type"),
      location: getStringField(formData, "location"),
      start_date: getStringField(formData, "start_date"),
      end_date: getStringField(formData, "end_date"),
      is_current: getBoolField(formData, "is_current"),
      short_overview: getStringField(formData, "short_overview"),
      responsibilities: parseLineList(formData.get("responsibilities")),
      contributions: parseLineList(formData.get("contributions")),
      technologies: parseCommaList(formData.get("technologies")),
      related_projects: parseCommaList(formData.get("related_projects")),
      outcomes: parseLineList(formData.get("outcomes")),
      additional_details: getStringField(formData, "additional_details"),
      display_order: getIntField(formData, "display_order", 0),
      status: getStatusField(formData),
    };

    let { error } = await writeRow(supabase, "experiences", id, {
      ...payload,
      gallery_images: gallery,
    });

    // Until migration 003 is run, entries without related images still save.
    if (error?.message.includes("'gallery_images' column")) {
      if (gallery.length) {
        return {
          ok: false,
          message:
            "Related images need a database update. Run supabase/migrations/003_experience_gallery.sql in the Supabase SQL Editor, then save again.",
        };
      }
      ({ error } = await writeRow(supabase, "experiences", id, payload));
    }

    if (error) return { ok: false, message: error.message };

    let cleaned = true;
    if (previous) {
      const kept = new Set(
        experienceImageUrls({
          company_logo_url: payload.company_logo_url,
          gallery_images: gallery,
        }),
      );
      cleaned = await removeUnusedExperienceImages(
        supabase,
        ALLOWED_TABLES,
        experienceImageUrls(previous).filter((url) => !kept.has(url)),
      );
    }

    revalidatePortfolio(["/admin/experience"]);
    return {
      ok: true,
      message: cleaned
        ? "Experience entry saved."
        : `Experience entry saved. ${CLEANUP_FAILED}`,
    };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Failed to save experience.",
    };
  }
}

export async function saveProjectAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const title = getRequiredStringField(formData, "title", "Project title");
    const slugInput = getStringField(formData, "slug");
    const slug = toSlug(slugInput || title);
    if (!slug) {
      return { ok: false, message: "Valid project slug is required." };
    }

    const coverImage = getStringField(formData, "cover_image_url");
    const githubUrl = getStringField(formData, "github_url");
    const liveUrl = getStringField(formData, "live_url");
    const docsUrl = getStringField(formData, "docs_url");
    const videoUrl = getStringField(formData, "video_url");

    if (coverImage) assertValidUrlField(coverImage, "Cover image URL");
    assertValidUrlField(githubUrl, "GitHub URL");
    assertValidUrlField(liveUrl, "Live demo URL");
    assertValidUrlField(docsUrl, "Documentation URL");
    assertValidUrlField(videoUrl, "Video URL");

    const payload = {
      title,
      slug,
      short_summary: getStringField(formData, "short_summary"),
      full_description: getStringField(formData, "full_description"),
      problem_solved: getStringField(formData, "problem_solved"),
      solution: getStringField(formData, "solution"),
      role_contribution: getStringField(formData, "role_contribution"),
      technologies: parseCommaList(formData.get("technologies")),
      cover_image_url: coverImage || null,
      gallery_images: parseLineList(formData.get("gallery_images")),
      github_url: githubUrl,
      live_url: liveUrl,
      docs_url: docsUrl,
      video_url: videoUrl,
      is_featured: getBoolField(formData, "is_featured"),
      project_status: getStringField(formData, "project_status", "Active"),
      display_order: getIntField(formData, "display_order", 0),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "projects", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/projects"]);
    return { ok: true, message: "Project saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save project.",
    };
  }
}

export async function saveAchievementAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const mediaUrl = getStringField(formData, "certificate_media_url");
    const relatedUrl = getStringField(formData, "related_project_url");

    if (mediaUrl) assertValidUrlField(mediaUrl, "Certificate media URL");
    assertValidUrlField(relatedUrl, "Related project URL");

    const payload = {
      event_name: getRequiredStringField(formData, "event_name", "Event name"),
      organizer: getStringField(formData, "organizer"),
      participation_role: getStringField(formData, "participation_role"),
      event_date: getStringField(formData, "event_date"),
      category: getStringField(formData, "category", "Achievement"),
      description: getStringField(formData, "description"),
      result_ranking: getStringField(formData, "result_ranking"),
      certificate_media_url: mediaUrl || null,
      related_project: getStringField(formData, "related_project"),
      related_project_url: relatedUrl,
      additional_details: getStringField(formData, "additional_details"),
      display_order: getIntField(formData, "display_order", 0),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "achievements", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/achievements"]);
    return { ok: true, message: "Achievement saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Failed to save achievement.",
    };
  }
}

export async function saveResearchAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const title = getRequiredStringField(formData, "title", "Research title");
    const slug = toSlug(getStringField(formData, "slug") || title);
    if (!slug) {
      return { ok: false, message: "Valid research slug is required." };
    }

    const paperUrl = getStringField(formData, "paper_url");
    const repoUrl = getStringField(formData, "repo_url");
    assertValidUrlField(paperUrl, "Publication URL");
    assertValidUrlField(repoUrl, "Repository URL");

    const payload = {
      title,
      slug,
      research_area: getStringField(formData, "research_area"),
      short_overview: getStringField(formData, "short_overview"),
      full_description: getStringField(formData, "full_description"),
      problem_statement: getStringField(formData, "problem_statement"),
      methodology: getStringField(formData, "methodology"),
      technologies: parseCommaList(formData.get("technologies")),
      dataset_description: getStringField(formData, "dataset_description"),
      collaborators: parseCommaList(formData.get("collaborators")),
      supervisor: getStringField(formData, "supervisor"),
      research_status: getStringField(
        formData,
        "research_status",
        "In Progress",
      ),
      paper_url: paperUrl,
      repo_url: repoUrl,
      related_images: parseLineList(formData.get("related_images")),
      display_order: getIntField(formData, "display_order", 0),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "research_entries", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/research"]);
    return { ok: true, message: "Research entry saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save research.",
    };
  }
}

export async function saveEducationAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const logoUrl = getStringField(formData, "institution_logo_url");
    if (logoUrl) assertValidUrlField(logoUrl, "Institution logo URL");

    const payload = {
      institution: getRequiredStringField(
        formData,
        "institution",
        "Institution",
      ),
      institution_logo_url: logoUrl || null,
      degree_program: getRequiredStringField(
        formData,
        "degree_program",
        "Degree / program",
      ),
      field_of_study: getStringField(formData, "field_of_study"),
      start_year: getStringField(formData, "start_year"),
      end_year: getStringField(formData, "end_year"),
      is_current: getBoolField(formData, "is_current"),
      grade_cgpa: getStringField(formData, "grade_cgpa"),
      description: getStringField(formData, "description"),
      achievements: parseLineList(formData.get("achievements")),
      relevant_courses: parseCommaList(formData.get("relevant_courses")),
      display_order: getIntField(formData, "display_order", 0),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "education_entries", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/education"]);
    return { ok: true, message: "Education entry saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save education.",
    };
  }
}

export async function saveCertificateAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const credentialUrl = getStringField(formData, "credential_url");
    const imageUrl = getStringField(formData, "certificate_image_url");
    const pdfUrl = getStringField(formData, "certificate_pdf_url");

    assertValidUrlField(credentialUrl, "Credential URL");
    if (imageUrl) assertValidUrlField(imageUrl, "Certificate image URL");
    if (pdfUrl) assertValidUrlField(pdfUrl, "Certificate PDF URL");

    const payload = {
      title: getRequiredStringField(formData, "title", "Certificate title"),
      issuing_organization: getStringField(formData, "issuing_organization"),
      issue_date: getStringField(formData, "issue_date"),
      expiration_date: getStringField(formData, "expiration_date"),
      credential_id: getStringField(formData, "credential_id"),
      credential_url: credentialUrl,
      certificate_image_url: imageUrl || null,
      certificate_pdf_url: pdfUrl || null,
      related_skills: parseCommaList(formData.get("related_skills")),
      description: getStringField(formData, "description"),
      display_order: getIntField(formData, "display_order", 0),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "certificates", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/certificates"]);
    return { ok: true, message: "Certificate saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Failed to save certificate.",
    };
  }
}

export async function saveContactSettingsAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const githubUrl = getStringField(formData, "github_url");
    const linkedinUrl = getStringField(formData, "linkedin_url");
    const ctaUrl = getStringField(formData, "cta_url");

    assertValidUrlField(githubUrl, "GitHub URL");
    assertValidUrlField(linkedinUrl, "LinkedIn URL");
    assertValidUrlField(ctaUrl, "CTA URL");

    const additionalLinks = parseLineList(formData.get("additional_links")).map(
      (line) => {
        const [label, url] = line.split("|").map((s) => s.trim());
        return { label: label || "Link", url: url || "#" };
      },
    );

    const payload = {
      eyebrow: getStringField(formData, "eyebrow", "Contact"),
      heading: getRequiredStringField(formData, "heading", "Contact heading"),
      intro_text: getStringField(formData, "intro_text"),
      email: getStringField(formData, "email"),
      github_url: githubUrl,
      linkedin_url: linkedinUrl,
      additional_links: additionalLinks,
      cta_text: getStringField(formData, "cta_text", "Send an Email"),
      cta_url: ctaUrl,
      is_visible: getBoolField(formData, "is_visible"),
      footer_text: getStringField(formData, "footer_text"),
      copyright_text: getStringField(formData, "copyright_text"),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "contact_settings", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/contact"]);
    return { ok: true, message: "Contact settings saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save contact.",
    };
  }
}

export async function saveNavigationItemAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const href = getRequiredStringField(formData, "href", "Target URL");
    assertValidUrlField(href, "Target URL");

    const payload = {
      label: getRequiredStringField(formData, "label", "Label"),
      href,
      display_order: getIntField(formData, "display_order", 0),
      is_visible: getBoolField(formData, "is_visible"),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "navigation_items", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/navigation"]);
    return { ok: true, message: "Navigation item saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Failed to save navigation item.",
    };
  }
}

export async function saveResumeDocumentAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const fileUrl = getRequiredStringField(formData, "file_url", "Resume PDF");
    assertValidUrlField(fileUrl, "Resume PDF URL");

    const isActive = getBoolField(formData, "is_active");
    const payload = {
      filename: getRequiredStringField(formData, "filename", "Filename"),
      file_url: fileUrl,
      storage_path: getStringField(formData, "storage_path"),
      button_label: getStringField(formData, "button_label", "Download PDF"),
      is_visible: getBoolField(formData, "is_visible"),
      is_active: isActive,
      file_size_bytes: getIntField(formData, "file_size_bytes", 0) || null,
      status: getStatusField(formData),
    };

    const saved = await writeRow(supabase, "resume_documents", id, payload);
    if (saved.error) return { ok: false, message: saved.error.message };

    if (isActive && payload.status === "published") {
      const { error } = await supabase
        .from("resume_documents")
        .update({ is_active: false })
        .eq("is_active", true)
        .neq("id", saved.id);
      if (error) return { ok: false, message: error.message };
    }
    revalidatePortfolio(["/admin/resume"]);
    return { ok: true, message: "Resume document saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save resume.",
    };
  }
}

export async function saveSiteSettingsAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await requireAdmin();
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { ok: false, message: "Supabase not configured." };

    const id = getStringField(formData, "id");
    const payload = {
      site_name: getRequiredStringField(formData, "site_name", "Site name"),
      short_name: getStringField(formData, "short_name", "MA"),
      meta_title: getStringField(formData, "meta_title"),
      meta_description: getStringField(formData, "meta_description"),
      resume_button_label: getStringField(
        formData,
        "resume_button_label",
        "Resume",
      ),
      resume_button_visible: getBoolField(formData, "resume_button_visible"),
      maintenance_mode: getBoolField(formData, "maintenance_mode"),
      status: getStatusField(formData),
    };

    const { error } = await writeRow(supabase, "site_settings", id, payload);

    if (error) return { ok: false, message: error.message };
    revalidatePortfolio(["/admin/settings"]);
    return { ok: true, message: "Site settings saved." };
  } catch (err) {
    unstable_rethrow(err);
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save settings.",
    };
  }
}
