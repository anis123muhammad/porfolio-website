import type { Metadata } from "next";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { Field, inputClass, textareaClass } from "@/components/admin/AdminFormFields";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";
import { saveAboutSectionAction } from "@/lib/cms/actions";
import { getAdminSingletonRow } from "@/lib/cms/queries";
import type { CmsAboutSection } from "@/types/cms";

export const metadata: Metadata = {
  title: "About Section | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminAboutPage() {
  const about = await getAdminSingletonRow<CmsAboutSection>("about_sections");

  const highlightsText = (about?.highlights ?? [])
    .map((h) => `${h.label} | ${h.value}`)
    .join("\n");

  return (
    <AdminPageShell
      title="About Section"
      description="Manage biography paragraphs, focus areas, interests, and profile snapshot highlights."
    >
      <ContentEditorForm
        title="About Content"
        action={saveAboutSectionAction}
        currentStatus={about?.status ?? "draft"}
        singleton
      >
        <input type="hidden" name="id" value={about?.id ?? ""} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Eyebrow">
            <input
              name="eyebrow"
              defaultValue={about?.eyebrow ?? "About"}
              className={inputClass}
            />
          </Field>
          <Field label="Display Order">
            <input
              name="display_order"
              type="number"
              defaultValue={about?.display_order ?? 0}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="About Heading" required>
          <input
            name="heading"
            required
            defaultValue={
              about?.heading ??
              "Engineering software with clarity, structure, and curiosity."
            }
            className={inputClass}
          />
        </Field>

        <Field label="Short Bio">
          <textarea
            name="short_bio"
            rows={3}
            defaultValue={about?.short_bio ?? ""}
            className={textareaClass}
          />
        </Field>

        <Field label="Detailed Biography">
          <textarea
            name="detailed_bio"
            rows={4}
            defaultValue={about?.detailed_bio ?? ""}
            className={textareaClass}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Professional Focus">
            <input
              name="professional_focus"
              defaultValue={about?.professional_focus ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Interests" hint="Comma-separated">
            <input
              name="interests"
              defaultValue={(about?.interests ?? []).join(", ")}
              className={inputClass}
            />
          </Field>
        </div>

        <Field
          label="Additional Paragraphs"
          hint="One paragraph per line"
        >
          <textarea
            name="additional_paragraphs"
            rows={3}
            defaultValue={(about?.additional_paragraphs ?? []).join("\n")}
            className={textareaClass}
          />
        </Field>

        <Field
          label="Snapshot Highlights"
          hint="One per line in format: Label | Value"
        >
          <textarea
            name="highlights"
            rows={4}
            defaultValue={highlightsText}
            placeholder="Discipline | Software Engineering"
            className={textareaClass}
          />
        </Field>

        <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
          <input
            type="checkbox"
            name="is_visible"
            defaultChecked={about?.is_visible ?? true}
            className="h-4 w-4 rounded border-zinc-300"
          />
          <span>Show About section on public portfolio</span>
        </label>
      </ContentEditorForm>
    </AdminPageShell>
  );
}
