import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";
import { PreviewBanner } from "@/components/admin/PreviewBanner";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { portfolioData } from "@/data/portfolio";
import { getPublicResumeBundle } from "@/lib/cms/public-data";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume preview and PDF download for ${siteConfig.name}.`,
};

// Browsers ignore the `download` attribute on cross-origin links, so ask
// Supabase Storage to send the file as an attachment instead.
function toDownloadUrl(pdfUrl: string, filename: string): string {
  if (!pdfUrl.includes("/storage/v1/object/public/")) return pdfUrl;

  const url = new URL(pdfUrl);
  url.searchParams.set("download", filename);
  return url.toString();
}

async function ResumeContent() {
  const { resumePage } = portfolioData;
  const resume = await getPublicResumeBundle();
  const downloadUrl = toDownloadUrl(resume.pdfUrl, resume.filename);

  return (
    <>
      {resume.previewMode ? <PreviewBanner redirectTo="/resume" /> : null}
      <Section bordered={false} className="py-12 sm:py-16">
        <Container className="space-y-8">
          <div className="flex flex-col justify-between gap-6 border-b border-zinc-200/80 pb-8 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{resumePage.backLabel}</span>
              </Link>

              <div className="space-y-2">
                <p className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase">
                  {resumePage.eyebrow}
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                  {resumePage.title}
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                  {resumePage.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {resume.hasResumePdf && resume.isVisible ? (
                <>
                  <a
                    href={downloadUrl}
                    download={resume.filename}
                    className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white shadow-2xs transition-colors hover:bg-zinc-800"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{resume.buttonLabel}</span>
                  </a>
                  <a
                    href={resume.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 shadow-2xs transition-colors hover:border-zinc-400 hover:bg-zinc-50"
                  >
                    <ExternalLink
                      className="h-4 w-4 text-zinc-600"
                      aria-hidden="true"
                    />
                    <span>{resumePage.openInNewTabLabel}</span>
                  </a>
                </>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title={`Add ${siteConfig.resume.publicFileHint} or upload in /admin/resume`}
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{resumePage.downloadLabel}</span>
                </button>
              )}
            </div>
          </div>

          {resume.hasResumePdf && resume.isVisible ? (
            <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-200/80 bg-zinc-50/70 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-700">
                  <FileText className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span>{resumePage.previewLabel}</span>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  {resume.filename}
                </span>
              </div>

              <div className="bg-zinc-100/60 p-2 sm:p-4">
                <iframe
                  src={`${resume.pdfUrl}#view=FitH`}
                  title={resumePage.title}
                  className="h-[70vh] min-h-[520px] w-full rounded-lg border border-zinc-200 bg-white sm:h-[78vh]"
                />
              </div>

              <div className="border-t border-zinc-200/80 bg-white px-4 py-3 text-xs text-zinc-500 sm:px-6">
                If the embedded PDF preview does not display in your mobile
                browser, use{" "}
                <a
                  href={downloadUrl}
                  download={resume.filename}
                  className="font-medium text-zinc-900 underline underline-offset-4"
                >
                  {resume.buttonLabel}
                </a>{" "}
                or{" "}
                <a
                  href={resume.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-zinc-900 underline underline-offset-4"
                >
                  {resumePage.openInNewTabLabel}
                </a>
                .
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-8 shadow-2xs sm:p-12">
              <div className="mx-auto flex max-w-lg flex-col items-center space-y-5 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-700">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <Badge variant="outline">PDF Pending</Badge>
                  <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
                    {resumePage.missingTitle}
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    {resumePage.missingDescription}
                  </p>
                </div>

                <div className="w-full rounded-xl border border-dashed border-zinc-300 bg-zinc-50/70 px-4 py-3 text-left font-mono text-xs text-zinc-600">
                  <div>Expected file: {siteConfig.resume.publicFileHint}</div>
                  <div>Configured URL: {resume.pdfUrl}</div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{resumePage.backLabel}</span>
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50"
                  >
                    <span>Contact</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}

export default function ResumePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fafafa]" />}>
      <ResumeContent />
    </Suspense>
  );
}
