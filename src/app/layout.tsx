import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { siteConfig } from "@/config/site";
import { getPublicChromeData } from "@/lib/cms/public-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

async function PublicHeader() {
  const chrome = await getPublicChromeData();
  return (
    <SiteHeader
      siteName={chrome.siteName}
      shortName={chrome.shortName}
      navItems={chrome.navItems}
      resumeLabel={chrome.resumeButtonLabel}
      resumeVisible={chrome.resumeButtonVisible}
    />
  );
}

async function PublicFooter() {
  const chrome = await getPublicChromeData();
  return (
    <SiteFooter
      name={chrome.siteName}
      footerText={chrome.footerText}
      copyrightText={chrome.copyrightText}
      githubUrl={chrome.githubUrl}
      linkedinUrl={chrome.linkedinUrl}
      email={chrome.email}
    />
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <Suspense fallback={<SiteHeader />}>
          <PublicHeader />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Suspense fallback={<SiteFooter />}>
          <PublicFooter />
        </Suspense>
      </body>
    </html>
  );
}
