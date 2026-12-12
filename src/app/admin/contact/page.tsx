import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { saveContactSettingsAction } from "@/lib/cms/actions";
import { getAdminSingletonRow } from "@/lib/cms/queries";
import type { CmsContactSettings } from "@/types/cms";

export const metadata: Metadata = {
  title: "Contact & Footer | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminContactPage() {
  const contact =
    await getAdminSingletonRow<CmsContactSettings>("contact_settings");

  const additionalLinksText = (contact?.additional_links ?? [])
    .map((l) => `${l.label} | ${l.url}`)
    .join("\n");

  return (
    <AdminPageShell
      title="Contact & Footer"
      description="Manage contact section copy, email, social links, CTA, and footer copyright."
    >
      <ContentEditorForm
        title="Contact & Footer Configuration"
        action={saveContactSettingsAction}
        currentStatus={contact?.status ?? "draft"}
        singleton
      >
        <input type="hidden" name="id" value={contact?.id ?? ""} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Eyebrow">
            <input
              name="eyebrow"
              defaultValue={contact?.eyebrow ?? "Contact"}
              className={inputClass}
            />
          </Field>
          <Field label="Contact Heading" required>
            <input
              name="heading"
              required
              defaultValue={contact?.heading ?? "Let's connect."}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Introductory Text">
          <textarea
            name="intro_text"
            rows={3}
            defaultValue={contact?.intro_text ?? ""}
            className={textareaClass}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Email">
            <input
              name="email"
              type="email"
              defaultValue={contact?.email ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="GitHub URL">
            <input
              name="github_url"
              defaultValue={contact?.github_url ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="LinkedIn URL">
            <input
              name="linkedin_url"
              defaultValue={contact?.linkedin_url ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="CTA Button Text">
            <input
              name="cta_text"
              defaultValue={contact?.cta_text ?? "Send an Email"}
              className={inputClass}
            />
          </Field>
          <Field label="CTA URL (optional override)">
            <input
              name="cta_url"
              defaultValue={contact?.cta_url ?? ""}
              placeholder="mailto:your@email.com"
              className={inputClass}
            />
          </Field>
        </div>

        <Field
          label="Additional Social Links"
          hint="One per line: Label | https://url"
        >
          <textarea
            name="additional_links"
            rows={2}
            defaultValue={additionalLinksText}
            className={textareaClass}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Footer Text">
            <input
              name="footer_text"
              defaultValue={
                contact?.footer_text ??
                "Built with Next.js, TypeScript & Tailwind CSS."
              }
              className={inputClass}
            />
          </Field>
          <Field label="Copyright Text">
            <input
              name="copyright_text"
              defaultValue={contact?.copyright_text ?? ""}
              placeholder="© 2026 Muhammad Anis"
              className={inputClass}
            />
          </Field>
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
          <input
            type="checkbox"
            name="is_visible"
            defaultChecked={contact?.is_visible ?? true}
            className="h-4 w-4 rounded border-zinc-300"
          />
          <span>Show Contact section on public portfolio</span>
        </label>
      </ContentEditorForm>
    </AdminPageShell>
  );
}
