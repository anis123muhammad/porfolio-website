import Image from "next/image";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { canOptimizeImage } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

/**
 * Responsive project showcase grid supporting screenshots, problem/role context,
 * technology stack tags, and repository/demo links.
 */
export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <Section id="projects" className="bg-white">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Projects"
          title="Selected software and engineering builds."
          description="Structured project cards highlighting the problem solved, individual contribution, technology stack, and source/demo links."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={`${project.title}-${index}`}
              className="flex flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-2xs transition-all hover:border-zinc-300 hover:shadow-sm"
            >
              <div className="relative flex aspect-video flex-col items-center justify-center gap-2 overflow-hidden border-b border-zinc-200/80 bg-zinc-50 px-4 text-center">
                {project.imageUrl ? (
                  <Image
                    src={project.imageUrl}
                    alt={`${project.title} preview`}
                    fill
                    unoptimized={!canOptimizeImage(project.imageUrl)}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                ) : (
                  <>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500">
                      <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-zinc-500">
                      {project.thumbnailLabel}
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-zinc-950">
                      {project.title}
                    </h3>
                    <Badge variant="outline">{project.status}</Badge>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-600">
                    {project.summary}
                  </p>

                  {project.problem || project.role ? (
                    <dl className="space-y-2 rounded-lg border border-zinc-100 bg-zinc-50/70 p-3 text-xs leading-relaxed">
                      {project.problem ? (
                        <div>
                          <dt className="font-mono font-medium text-zinc-500 uppercase">
                            Problem
                          </dt>
                          <dd className="mt-0.5 text-zinc-700">
                            {project.problem}
                          </dd>
                        </div>
                      ) : null}
                      {project.role ? (
                        <div>
                          <dt className="font-mono font-medium text-zinc-500 uppercase">
                            My Role
                          </dt>
                          <dd className="mt-0.5 text-zinc-700">
                            {project.role}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  ) : null}
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 border-t border-zinc-100 pt-4 text-xs font-medium">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-700 transition-colors hover:text-zinc-950"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        title={
                          project.liveUrl === "#"
                            ? "Placeholder live demo link"
                            : "Open live demo"
                        }
                        className="inline-flex items-center gap-1.5 text-zinc-700 transition-colors hover:text-zinc-950"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
