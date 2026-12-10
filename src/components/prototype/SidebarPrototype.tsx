"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  FolderGit2,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/config/site";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface PrototypeNavItem {
  id: string;
  number?: string;
  label: string;
}

const prototypeNav: PrototypeNavItem[] = [
  { id: "proto-home", label: "Home" },
  { id: "proto-about", number: "01", label: "About" },
  { id: "proto-experience", number: "02", label: "Experience" },
  { id: "proto-projects", number: "03", label: "Projects" },
  { id: "proto-achievements", number: "04", label: "Achievements" },
  { id: "proto-research", number: "05", label: "Research" },
  { id: "proto-contact", number: "06", label: "Contact" },
];

const prototypeExperienceDetails = [
  {
    role: "[Software Engineering Intern / Role Title]",
    organization: "[Organization / Company Name]",
    period: "[Month YYYY – Month YYYY]",
    overview:
      "Concise overview of the role scope, team environment, and core engineering focus (placeholder).",
    responsibilities: [
      "[Placeholder responsibility: Implemented responsive frontend modules and reusable UI components.]",
      "[Placeholder responsibility: Collaborated on REST API integration, validation, and code reviews.]",
    ],
    outcomes: [
      "[Placeholder outcome / project: Delivered feature milestone or improved workflow reliability.]",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
  },
  {
    role: "[Full-Stack / AI-ML Project Contributor]",
    organization: "[University Lab / Organization]",
    period: "[Month YYYY – Month YYYY]",
    overview:
      "Second expandable timeline entry demonstrating multi-role readability without visual clutter (placeholder).",
    responsibilities: [
      "[Placeholder responsibility: Structured data pipelines and documented technical findings.]",
      "[Placeholder responsibility: Maintained Git workflow and automated lint/type checks.]",
    ],
    outcomes: [
      "[Placeholder outcome / project: Published internal prototype or technical report.]",
    ],
    technologies: ["Python", "React", "Git", "[ML Tooling]"],
  },
];

const prototypeFeaturedProjects = [
  {
    title: "[Featured Project 01]",
    thumbnailLabel: "Screenshot / Preview Placeholder",
    description:
      "Placeholder summary highlighting the application architecture and user-facing capabilities.",
    problem:
      "[Placeholder problem statement: Explain the workflow bottleneck or user need addressed.]",
    role: "[Placeholder role: Full-Stack Developer — UI, API design & deployment]",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: siteConfig.social.github,
    liveUrl: "#",
  },
  {
    title: "[Featured Project 02]",
    thumbnailLabel: "Screenshot / Preview Placeholder",
    description:
      "Second featured project card with alternating layout and structured problem/role metadata.",
    problem:
      "[Placeholder problem statement: Describe the technical challenge or dataset/system problem.]",
    role: "[Placeholder role: Backend / AI-ML Integration & Evaluation]",
    stack: ["React", "Python", "[Database]"],
    githubUrl: siteConfig.social.github,
    liveUrl: "#",
  },
];

function NumberedHeading({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="flex items-baseline gap-2.5 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
        <span className="font-mono text-sm font-medium text-zinc-500">
          {number}.
        </span>
        <span>{title}</span>
      </h2>
      <div className="h-px flex-1 bg-zinc-200" aria-hidden="true" />
    </div>
  );
}

/**
 * Non-destructive visual prototype demonstrating sticky left sidebar navigation,
 * numbered section hierarchy, expandable experience cards, and featured projects.
 */
export function SidebarPrototype() {
  const [activeId, setActiveId] = useState("proto-home");
  const [expandedExpIndex, setExpandedExpIndex] = useState<number | null>(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const sections = prototypeNav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900">
      {/* Prototype Review Banner */}
      <div className="border-b border-zinc-200 bg-zinc-950 px-4 py-2 text-xs text-zinc-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span className="font-mono">
            UI Refinement Prototype (/prototype) — Existing homepage (/) remains unchanged
          </span>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-white underline underline-offset-4 hover:text-zinc-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Current Homepage</span>
          </Link>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/95 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <a
            href="#proto-home"
            className="flex items-center gap-2 text-sm font-semibold text-zinc-950"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-950 font-mono text-xs text-white">
              {siteConfig.shortName}
            </span>
            <span>{siteConfig.name}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-expanded={mobileNavOpen}
            aria-label="Toggle prototype navigation"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-700"
          >
            {mobileNavOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileNavOpen ? (
          <nav
            aria-label="Prototype mobile navigation"
            className="space-y-1 border-t border-zinc-200 bg-white px-5 py-4"
          >
            {prototypeNav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileNavOpen(false)}
                className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-zinc-700 hover:bg-zinc-100"
              >
                {item.number ? (
                  <span className="font-mono text-xs text-zinc-400">
                    {item.number}.
                  </span>
                ) : null}
                <span>{item.label}</span>
              </a>
            ))}
            <div className="pt-2">
              <Link
                href={siteConfig.resume.pageUrl}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-3 py-2 text-sm font-medium text-white"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </Link>
            </div>
          </nav>
        ) : null}
      </div>

      {/* Desktop 2-Column Sticky Sidebar + Main Content */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-12">
        {/* Sticky Left Sidebar */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-0 flex h-screen flex-col justify-between py-14">
            <div className="space-y-8">
              <div className="space-y-3">
                <a
                  href="#proto-home"
                  className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-zinc-950"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 font-mono text-xs text-white">
                    {siteConfig.shortName}
                  </span>
                  <span>{siteConfig.name}</span>
                </a>
                <p className="text-xs leading-relaxed text-zinc-600">
                  Software Engineering Student · Full-Stack Developer · AI /
                  GenAI Enthusiast
                </p>
              </div>

              <nav aria-label="Prototype sidebar navigation" className="space-y-1">
                {prototypeNav.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={cn(
                        "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                        isActive
                          ? "bg-white font-medium text-zinc-950 shadow-2xs ring-1 ring-zinc-200/80"
                          : "text-zinc-500 hover:text-zinc-950",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-px transition-all",
                          isActive
                            ? "w-6 bg-zinc-950"
                            : "w-3 bg-zinc-300 group-hover:w-5 group-hover:bg-zinc-500",
                        )}
                      />
                      {item.number ? (
                        <span className="font-mono text-xs text-zinc-400">
                          {item.number}.
                        </span>
                      ) : null}
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-4">
              <Link
                href={siteConfig.resume.pageUrl}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-2xs transition-colors hover:border-zinc-400 hover:bg-zinc-50"
              >
                <FileText className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                <span>Resume</span>
              </Link>

              <div className="flex items-center gap-4 text-xs font-medium text-zinc-600">
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-zinc-950"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-zinc-950"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </aside>

        {/* Scrollable Right Content Column */}
        <main className="space-y-20 py-12 lg:col-span-8 lg:py-16">
          {/* Focused Hero */}
          <section id="proto-home" className="scroll-mt-16 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase">
                Portfolio Prototype
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
                {portfolioData.hero.name}
              </h1>
              <p className="text-base font-medium text-zinc-700 sm:text-lg">
                Software Engineering Student · Full-Stack Developer · AI /
                GenAI Enthusiast
              </p>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              {portfolioData.hero.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#proto-projects"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href={siteConfig.resume.pageUrl}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50"
              >
                <FileText className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                <span>Resume</span>
              </Link>
            </div>
          </section>

          {/* 01. About */}
          <section id="proto-about" className="scroll-mt-16 space-y-6">
            <NumberedHeading number="01" title="About" />
            <div className="space-y-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              {portfolioData.about.paragraphs.slice(0, 2).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {/* 02. Detailed Expandable Experience */}
          <section id="proto-experience" className="scroll-mt-16 space-y-6">
            <NumberedHeading number="02" title="Experience" />

            <div className="space-y-4">
              {prototypeExperienceDetails.map((exp, index) => {
                const isExpanded = expandedExpIndex === index;
                return (
                  <article
                    key={exp.role}
                    className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-colors hover:border-zinc-300"
                  >
                    <div className="grid gap-4 sm:grid-cols-12">
                      <div className="font-mono text-xs text-zinc-500 sm:col-span-3 sm:pt-1">
                        {exp.period}
                      </div>

                      <div className="space-y-3 sm:col-span-9">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h3 className="text-base font-semibold text-zinc-950">
                              {exp.role}
                            </h3>
                            <p className="text-sm font-medium text-zinc-600">
                              {exp.organization}
                            </p>
                          </div>
                          <Badge variant="outline">Placeholder</Badge>
                        </div>

                        <p className="text-sm leading-relaxed text-zinc-600">
                          {exp.overview}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {exp.technologies.map((tech) => (
                            <Badge key={tech}>{tech}</Badge>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedExpIndex(isExpanded ? null : index)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950"
                        >
                          <span>
                            {isExpanded
                              ? "Hide responsibilities & outcomes"
                              : "View responsibilities & outcomes"}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>

                        {isExpanded ? (
                          <div className="space-y-4 border-t border-zinc-100 pt-4 text-sm text-zinc-600">
                            <div>
                              <p className="mb-1.5 font-mono text-[11px] font-medium text-zinc-500 uppercase">
                                Responsibilities
                              </p>
                              <ul className="space-y-1.5">
                                {exp.responsibilities.map((item, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <p className="mb-1.5 font-mono text-[11px] font-medium text-zinc-500 uppercase">
                                Projects &amp; Outcomes
                              </p>
                              <ul className="space-y-1.5">
                                {exp.outcomes.map((item, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 03. Featured Projects */}
          <section id="proto-projects" className="scroll-mt-16 space-y-6">
            <NumberedHeading number="03" title="Projects" />

            <div className="space-y-6">
              {prototypeFeaturedProjects.map((project) => (
                <article
                  key={project.title}
                  className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-2xs transition-all hover:border-zinc-300 hover:shadow-sm"
                >
                  <div className="grid md:grid-cols-12">
                    <div className="flex aspect-video flex-col items-center justify-center gap-2 border-b border-zinc-200/80 bg-zinc-50 p-6 text-center md:col-span-5 md:aspect-auto md:border-r md:border-b-0">
                      <FolderGit2
                        className="h-6 w-6 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-zinc-500">
                        {project.thumbnailLabel}
                      </span>
                    </div>

                    <div className="space-y-4 p-6 md:col-span-7">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-semibold text-zinc-950">
                          {project.title}
                        </h3>
                        <Badge variant="outline">Featured</Badge>
                      </div>

                      <p className="text-sm leading-relaxed text-zinc-600">
                        {project.description}
                      </p>

                      <dl className="space-y-2 rounded-lg border border-zinc-100 bg-zinc-50/70 p-3 text-xs">
                        <div>
                          <dt className="font-mono font-medium text-zinc-500 uppercase">
                            Problem Solved
                          </dt>
                          <dd className="mt-0.5 text-zinc-700">
                            {project.problem}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono font-medium text-zinc-500 uppercase">
                            My Role
                          </dt>
                          <dd className="mt-0.5 text-zinc-700">
                            {project.role}
                          </dd>
                        </div>
                      </dl>

                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 border-t border-zinc-100 pt-3 text-xs font-medium">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-zinc-950"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                        <a
                          href={project.liveUrl}
                          className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-zinc-950"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 04. Achievements */}
          <section id="proto-achievements" className="scroll-mt-16 space-y-5">
            <NumberedHeading number="04" title="Achievements" />
            <p className="text-sm text-zinc-600">
              Placeholder milestone list aligned to the numbered hierarchy (full
              cards will carry over from the existing Achievements section).
            </p>
          </section>

          {/* 05. Research */}
          <section id="proto-research" className="scroll-mt-16 space-y-5">
            <NumberedHeading number="05" title="Research" />
            <p className="text-sm text-zinc-600">
              Academic research and AI / GenAI explorations section aligned to
              the numbered hierarchy.
            </p>
          </section>

          {/* 06. Contact */}
          <section id="proto-contact" className="scroll-mt-16 space-y-5 pb-12">
            <NumberedHeading number="06" title="Contact" />
            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-zinc-200 bg-white p-6">
              <p className="flex-1 text-sm text-zinc-600">
                {portfolioData.contact.description}
              </p>
              <a
                href={`mailto:${siteConfig.social.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
