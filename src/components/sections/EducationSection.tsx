import { GraduationCap, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { EducationItem } from "@/types/portfolio";

interface EducationSectionProps {
  items: EducationItem[];
}

/**
 * Academic background with degree, institution, and relevant coursework.
 */
export function EducationSection({ items }: EducationSectionProps) {
  return (
    <Section id="education">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Education"
          title="Academic background."
          description="University degree details and foundational software engineering coursework."
        />

        <div className="space-y-6">
          {items.map((item, index) => (
            <article
              key={`${item.degree}-${index}`}
              className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-800">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-zinc-950">
                        {item.degree}
                      </h3>
                      {item.isPlaceholder ? (
                        <Badge variant="outline">Placeholder</Badge>
                      ) : null}
                    </div>
                    <p className="text-sm font-medium text-zinc-700">
                      {item.institution}
                    </p>
                    <p className="inline-flex items-center gap-1 text-xs text-zinc-500">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.location}</span>
                    </p>
                  </div>
                </div>

                <span className="font-mono text-xs font-medium text-zinc-600">
                  {item.period}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-600">
                {item.details}
              </p>

              <div className="mt-6 border-t border-zinc-100 pt-5">
                <p className="mb-3 font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.coursework.map((course) => (
                    <Badge key={course}>{course}</Badge>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
