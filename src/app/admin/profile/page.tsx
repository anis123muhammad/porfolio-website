import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { saveSiteProfileAction } from "@/lib/cms/actions";
import { getAdminSingletonRow } from "@/lib/cms/queries";
import type { CmsSiteProfile } from "@/types/cms";

export const metadata: Metadata = {
  title: "Profile & Hero | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminProfilePage() {
  const profile = await getAdminSingletonRow<CmsSiteProfile>("site_profile");

  const otherLinksText = (profile?.other_social_links ?? [])
    .map((l) => `${l.label} | ${l.url}`)
    .join("\n");

  return (
    <AdminPageShell
      title="Profile & Hero"
      description="Manage your name, role tagline, introduction, profile photo, and hero CTAs."
    >
      <ContentEditorForm
        title="Hero & Profile Details"
        description="Published values appear directly in the homepage Hero section."
        action={saveSiteProfileAction}
        currentStatus={profile?.status ?? "draft"}
        singleton
      >
        <input type="hidden" name="id" value={profile?.id ?? ""} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name" required>
            <input
              name="full_name"
              required
              defaultValue={profile?.full_name ?? "Muhammad Anis"}
              className={inputClass}
            />
          </Field>

          <Field label="Professional Title / Eyebrow">
            <input
              name="professional_title"
              defaultValue={
                profile?.professional_title ?? "Software Engineering Portfolio"
              }
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Role Tagline">
          <input
            name="role_tagline"
            defaultValue={
              profile?.role_tagline ??
              "Software Engineering Student | Full-Stack Developer | AI/ML Enthusiast"
            }
            className={inputClass}
          />
        </Field>

        <Field label="Short Introduction">
          <textarea
            name="short_intro"
            rows={3}
            defaultValue={profile?.short_intro ?? ""}
            className={textareaClass}
          />
        </Field>

        <Field label="Extended Hero Description (Optional)">
          <textarea
            name="hero_description"
            rows={2}
            defaultValue={profile?.hero_description ?? ""}
            className={textareaClass}
          />
        </Field>

        <ImageUploadField
          name="profile_image_url"
          label="Profile Image"
          folder="profile"
          defaultValue={profile?.profile_image_url}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Primary CTA Label">
            <input
              name="primary_cta_label"
              defaultValue={profile?.primary_cta_label ?? "View Projects"}
              className={inputClass}
            />
          </Field>
          <Field label="Primary CTA Destination">
            <input
              name="primary_cta_href"
              defaultValue={profile?.primary_cta_href ?? "#projects"}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Resume Button Label">
            <input
              name="resume_button_label"
              defaultValue={profile?.resume_button_label ?? "Resume"}
              className={inputClass}
            />
          </Field>
          <Field label="Availability Note">
            <input
              name="availability_note"
              defaultValue={profile?.availability_note ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
          <input
            type="checkbox"
            name="resume_button_visible"
            defaultChecked={profile?.resume_button_visible ?? true}
            className="h-4 w-4 rounded border-zinc-300"
          />
          <span>Show Resume button in Hero</span>
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Email">
            <input
              name="email"
              type="email"
              defaultValue={profile?.email ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="GitHub URL">
            <input
              name="github_url"
              defaultValue={profile?.github_url ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="LinkedIn URL">
            <input
              name="linkedin_url"
              defaultValue={profile?.linkedin_url ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <Field
          label="Other Social Links"
          hint="One per line in format: Label | https://url"
        >
          <textarea
            name="other_social_links"
            rows={3}
            defaultValue={otherLinksText}
            placeholder="X / Twitter | https://x.com/..."
            className={textareaClass}
          />
        </Field>
      </ContentEditorForm>
    </AdminPageShell>
  );
}
