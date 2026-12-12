import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, UserRound } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/config/site";
import { canOptimizeImage } from "@/lib/utils";
import type { HeroData } from "@/types/portfolio";

interface HeroSectionProps {
  data: HeroData;
  githubUrl?: string;
  linkedinUrl?: string;
  linkedinLabel?: string;
  otherLinks?: { label: string; url: string }[];
  profileImageUrl?: string | null;
  resumeButtonVisible?: boolean;
}

/**
 * Primary hero introduction section with CTAs, social links, and profile area.
 */
export function HeroSection({
  data,
  githubUrl = siteConfig.social.github,
  linkedinUrl = siteConfig.social.linkedin,
  linkedinLabel = siteConfig.social.linkedinLabel,
  otherLinks = [],
  profileImageUrl,
  resumeButtonVisible = true,
}: HeroSectionProps) {
  return (
    <Section id="home" className="bg-white py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs font-medium text-zinc-600">
              <span
                className="h-1.5 w-1.5 rounded-full bg-zinc-900"
                aria-hidden="true"
              />
              <span>{data.eyebrow}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
                {data.name}
              </h1>
              <p className="text-base font-medium text-zinc-700 sm:text-lg">
                {data.role}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-zinc-600">
              {data.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={data.primaryCtaHref}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white shadow-2xs transition-colors hover:bg-zinc-800"
              >
                <span>{data.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {resumeButtonVisible ? (
                <Link
                  href={data.secondaryCtaHref}
                  title={data.availabilityNote}
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 shadow-2xs transition-colors hover:border-zinc-400 hover:bg-zinc-50"
                >
                  <FileText className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                  <span>{data.secondaryCtaLabel}</span>
                </Link>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-zinc-600">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-zinc-950"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-zinc-950"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>{linkedinLabel}</span>
              </a>

              {otherLinks.map((link, index) => (
                <a
                  key={`${link.url}-${index}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium transition-colors hover:text-zinc-950"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <div className="w-full max-w-[280px] rounded-2xl border border-zinc-200 bg-zinc-50 p-3 shadow-2xs">
              {profileImageUrl ? (
                <div className="relative aspect-square overflow-hidden rounded-xl border border-zinc-200 bg-white">
                  <Image
                    src={profileImageUrl}
                    alt={data.name}
                    fill
                    sizes="280px"
                    unoptimized={!canOptimizeImage(profileImageUrl)}
                    className="object-cover object-[50%_12%]"
                  />
                </div>
              ) : (
                <div className="flex aspect-square flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-500">
                    <UserRound className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-zinc-800">
                      {data.profileImagePlaceholderLabel}
                    </p>
                    <p className="font-mono text-[11px] text-zinc-400">
                      Optional portrait slot
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
