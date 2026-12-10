"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

import type { NavItem } from "@/types/site";

interface SiteHeaderProps {
  siteName?: string;
  shortName?: string;
  navItems?: NavItem[];
  resumeLabel?: string;
  resumeVisible?: boolean;
}

/**
 * Sticky responsive site navigation bar shared across pages.
 */
export function SiteHeader({
  siteName = siteConfig.name,
  shortName = siteConfig.shortName,
  navItems = siteConfig.navItems,
  resumeLabel = "Resume",
  resumeVisible = true,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (pathname?.startsWith("/prototype") || pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-950 transition-opacity hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-950 font-mono text-xs font-semibold text-white"
          >
            {shortName}
          </span>
          <span>{siteName}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex md:items-center">
          {resumeVisible ? (
            <Link
              href={siteConfig.resume.pageUrl}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-1.5 text-sm font-medium text-zinc-900 shadow-2xs transition-colors hover:border-zinc-400 hover:bg-zinc-50"
            >
              <FileText className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
              <span>{resumeLabel}</span>
            </Link>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </Container>

      {mobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-zinc-200/80 bg-white md:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
              >
                {item.label}
              </Link>
            ))}
            {resumeVisible ? (
              <div className="mt-2 border-t border-zinc-100 pt-3">
                <Link
                  href={siteConfig.resume.pageUrl}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{resumeLabel}</span>
                </Link>
              </div>
            ) : null}
          </Container>
        </div>
      ) : null}
    </header>
  );
}
