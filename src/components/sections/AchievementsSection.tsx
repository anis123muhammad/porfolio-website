import { ArrowUpRight, Award } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { AchievementItem } from "@/types/portfolio";

interface AchievementsSectionProps {
  items: AchievementItem[];
}

/**
 * Cards showcasing hackathons, coding competitions, scholarships, and awards.
 */
export function AchievementsSection({ items }: AchievementsSectionProps) {
  return (
    <Section id="achievements">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Achievements & Hackathons"
          title="Competitions, awards, and milestones."
          description="Dedicated space for hackathons, programming contests, scholarships, and verified recognitions."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {items.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all hover:border-zinc-300 hover:shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="flex items-center gap-2">
                    <Badge>{item.category}</Badge>
                    {item.date ? (
                      <span className="font-mono text-xs text-zinc-500">
                        {item.date}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold text-zinc-950">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-zinc-500">
                    {item.issuer}
                  </p>
                </div>

                {item.role || item.result ? (
                  <dl className="space-y-1.5 rounded-lg border border-zinc-100 bg-zinc-50/70 p-3 text-xs">
                    {item.role ? (
                      <div className="flex items-baseline justify-between gap-2">
                        <dt className="font-mono text-zinc-500">Role</dt>
                        <dd className="text-right font-medium text-zinc-800">
                          {item.role}
                        </dd>
                      </div>
                    ) : null}
                    {item.result ? (
                      <div className="flex items-baseline justify-between gap-2">
                        <dt className="font-mono text-zinc-500">Result</dt>
                        <dd className="text-right font-medium text-zinc-800">
                          {item.result}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                ) : null}

                <p className="text-sm leading-relaxed text-zinc-600">
                  {item.description}
                </p>
              </div>

              {item.isPlaceholder || item.linkUrl ? (
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-100 pt-3">
                  {item.isPlaceholder ? (
                    <Badge variant="outline">Placeholder Entry</Badge>
                  ) : (
                    <span />
                  )}

                  {item.linkUrl ? (
                    <a
                      href={item.linkUrl}
                      title={
                        item.linkUrl === "#"
                          ? "Placeholder achievement link"
                          : "View certificate or project"
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950"
                    >
                      <span>{item.linkLabel ?? "View Details"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
