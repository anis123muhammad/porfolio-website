import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { AboutData } from "@/types/portfolio";

interface AboutSectionProps {
  data: AboutData;
}

/**
 * Software engineering background, development interests, and focus summary.
 */
export function AboutSection({ data }: AboutSectionProps) {
  return (
    <Section id="about">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeading eyebrow={data.eyebrow} title={data.title} />
            <div className="space-y-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
              {data.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-2">
            <div className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs">
              <h3 className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase">
                Profile Snapshot
              </h3>
              <dl className="mt-4 divide-y divide-zinc-100">
                {data.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <dt className="text-xs font-medium text-zinc-500">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-zinc-900">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
