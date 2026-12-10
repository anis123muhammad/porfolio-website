import { ArrowUpRight, FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ResearchItem } from "@/types/portfolio";

interface ResearchSectionProps {
  items: ResearchItem[];
}

/**
 * Academic research and AI/ML exploration section.
 */
export function ResearchSection({ items }: ResearchSectionProps) {
  return (
    <Section id="research" className="bg-white">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Research"
          title="Academic research and AI / ML explorations."
          description="Structured cards for technical papers, experimental studies, and applied machine learning work."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-6 transition-all hover:border-zinc-300 hover:bg-white hover:shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700">
                      <FlaskConical className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {item.domain}
                    </span>
                  </div>
                  <Badge variant="outline">{item.status}</Badge>
                </div>

                <h3 className="text-lg font-semibold text-zinc-950">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-zinc-600">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/70 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="subtle">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {item.linkUrl ? (
                  <a
                    href={item.linkUrl}
                    title="Placeholder research link"
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950"
                  >
                    <span>Read Summary</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
