"use client";

import { useState } from "react";
import Image from "next/image";
import { Briefcase, ChevronDown, ChevronUp, MapPin } from "lucide-react";
import { ImageGallery } from "@/components/sections/ImageGallery";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { canOptimizeImage } from "@/lib/utils";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

/**
 * Structured timeline cards for internships and software engineering experience,
 * with expandable details for responsibilities and project outcomes.
 */
export function ExperienceSection({ items }: ExperienceSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <Section id="experience">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Experience"
          title="Internships and engineering roles."
          description="Structured timeline entries ready to be updated with confirmed dates, organizations, and deliverables."
        />

        <div className="relative space-y-6 border-l border-zinc-200 pl-6 sm:pl-8">
          {items.map((item, index) => {
            const hasDetails =
              item.highlights.length > 0 ||
              (item.outcomes && item.outcomes.length > 0);
            const isExpanded = expandedIndex === index;

            return (
              <article
                key={`${item.role}-${index}`}
                className="relative rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all hover:border-zinc-300 hover:shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-zinc-900 bg-white sm:-left-[39px]"
                />

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-zinc-950 sm:text-lg">
                        {item.role}
                      </h3>
                      {item.isPlaceholder ? (
                        <Badge variant="outline">Placeholder</Badge>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-600">
                      <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800">
                        {item.logoUrl ? (
                          <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-zinc-200 bg-white">
                            <Image
                              src={item.logoUrl}
                              alt={`${item.organization} logo`}
                              fill
                              sizes="24px"
                              unoptimized={!canOptimizeImage(item.logoUrl)}
                              className="object-contain p-0.5"
                            />
                          </span>
                        ) : (
                          <Briefcase className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                        )}
                        {item.organization}
                      </span>
                      <span className="inline-flex items-center gap-1 text-zinc-500">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 sm:items-end">
                    <span className="font-mono text-xs font-medium text-zinc-600">
                      {item.period}
                    </span>
                    <Badge>{item.type}</Badge>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                  {item.summary}
                </p>

                {item.technologies && item.technologies.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <Badge key={tech} variant="subtle">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                ) : null}

                {item.images && item.images.length > 0 ? (
                  <ImageGallery images={item.images} context={item.organization} />
                ) : null}

                {hasDetails ? (
                  <div className="mt-4 border-t border-zinc-100 pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedIndex(isExpanded ? null : index)
                      }
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950"
                    >
                      <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded ? (
                      <div className="mt-4 space-y-4 text-sm text-zinc-600">
                        {item.highlights.length > 0 ? (
                          <div className="space-y-2">
                            <p className="font-mono text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                              Responsibilities &amp; Contributions
                            </p>
                            <ul className="space-y-2">
                              {item.highlights.map((bullet, bulletIndex) => (
                                <li
                                  key={bulletIndex}
                                  className="flex items-start gap-2.5"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}

                        {item.outcomes && item.outcomes.length > 0 ? (
                          <div className="space-y-2">
                            <p className="font-mono text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                              Projects &amp; Outcomes
                            </p>
                            <ul className="space-y-2">
                              {item.outcomes.map((outcome, outcomeIndex) => (
                                <li
                                  key={outcomeIndex}
                                  className="flex items-start gap-2.5"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400"
                                  />
                                  <span>{outcome}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
