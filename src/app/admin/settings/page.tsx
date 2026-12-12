import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { saveSiteSettingsAction } from "@/lib/cms/actions";
import { getAdminSingletonRow } from "@/lib/cms/queries";
import type { CmsSiteSettings } from "@/types/cms";

export const metadata: Metadata = {
  title: "Site Settings | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  const settings = await getAdminSingletonRow<CmsSiteSettings>("site_settings");

  return (
    <AdminPageShell
      title="Site Settings"
      description="Global portfolio branding, SEO metadata, and site-wide flags."
    >
      <ContentEditorForm
        title="General & SEO Settings"
        action={saveSiteSettingsAction}
        currentStatus={settings?.status ?? "draft"}
        singleton
      >
        <input type="hidden" name="id" value={settings?.id ?? ""} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Site Name" required>
            <input
              name="site_name"
              required
              defaultValue={settings?.site_name ?? "Muhammad Anis"}
              className={inputClass}
            />
          </Field>
          <Field label="Monogram / Short Name">
            <input
              name="short_name"
              defaultValue={settings?.short_name ?? "MA"}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Meta Title">
          <input
            name="meta_title"
            defaultValue={
              settings?.meta_title ??
              "Muhammad Anis — Software Engineering & Full-Stack Portfolio"
            }
            className={inputClass}
          />
        </Field>

        <Field label="Meta Description">
          <textarea
            name="meta_description"
            rows={3}
            defaultValue={settings?.meta_description ?? ""}
            className={textareaClass}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Navbar Resume Button Label">
            <input
              name="resume_button_label"
              defaultValue={settings?.resume_button_label ?? "Resume"}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
            <input
              type="checkbox"
              name="resume_button_visible"
              defaultChecked={settings?.resume_button_visible ?? true}
              className="h-4 w-4 rounded border-zinc-300"
            />
            <span>Show Resume button in top navbar</span>
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
            <input
              type="checkbox"
              name="maintenance_mode"
              defaultChecked={settings?.maintenance_mode ?? false}
              className="h-4 w-4 rounded border-zinc-300"
            />
            <span>Enable maintenance banner notice</span>
          </label>
        </div>
      </ContentEditorForm>
    </AdminPageShell>
  );
}
