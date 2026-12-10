import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SkillCategory } from "@/types/portfolio";

interface SkillsSectionProps {
  categories: SkillCategory[];
}

/**
 * Organized technical skill categories rendered with clean cards and badges.
 */
export function SkillsSection({ categories }: SkillsSectionProps) {
  return (
    <Section id="skills" className="bg-white">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Core stack and engineering capabilities."
          description="Organized across languages, full-stack web technologies, databases, AI/ML foundations, and development tooling."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.title}
              className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-6 transition-colors hover:border-zinc-300"
            >
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold text-zinc-950">
                    {category.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-500">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="subtle">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
