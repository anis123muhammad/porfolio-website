import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CertificateItem } from "@/types/portfolio";

interface CertificatesSectionProps {
  items: CertificateItem[];
}

/**
 * Responsive card grid for technical and academic certificates.
 */
export function CertificatesSection({ items }: CertificatesSectionProps) {
  return (
    <Section id="certificates" className="bg-white">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Certificates"
          title="Certifications and completed courses."
          description="Structured gallery ready for verified credentials, issuers, and completion dates."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((cert, index) => (
            <article
              key={`${cert.title}-${index}`}
              className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-6 transition-all hover:border-zinc-300 hover:bg-white hover:shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700">
                    <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {cert.date}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-zinc-950">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-zinc-600">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-zinc-200/70 pt-4">
                {cert.isPlaceholder ? (
                  <Badge variant="outline">Placeholder</Badge>
                ) : (
                  <span />
                )}
                <a
                  href={cert.credentialUrl}
                  title="Placeholder credential verification link"
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950"
                >
                  <span>{cert.credentialLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
