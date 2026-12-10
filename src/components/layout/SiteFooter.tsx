"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/config/site";

interface SiteFooterProps {
  name?: string;
  footerText?: string;
  copyrightText?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  email?: string;
}

/**
 * Minimal, professional site footer shared across public App Router pages.
 */
export function SiteFooter({
  name = siteConfig.name,
  footerText = "Built with Next.js, TypeScript & Tailwind CSS.",
  copyrightText,
  githubUrl = siteConfig.social.github,
  linkedinUrl = siteConfig.social.linkedin,
  email = siteConfig.social.email,
}: SiteFooterProps) {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/prototype")) {
    return null;
  }

  return (
    <footer className="border-t border-zinc-200/80 bg-white">
      <Container className="flex flex-col items-start justify-between gap-4 py-8 text-sm text-zinc-600 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-medium text-zinc-900">{name}</p>
          <p className="text-xs text-zinc-500">
            {copyrightText ||
              `© ${siteConfig.copyrightYear} ${name}. ${footerText}`}
          </p>
        </div>

        <div className="flex items-center gap-4">
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          ) : null}
          {linkedinUrl ? (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          ) : null}
          {email ? (
            <Link
              href={`mailto:${email}`}
              aria-label="Email contact"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </Link>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
