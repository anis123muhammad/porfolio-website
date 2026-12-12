import { Suspense } from "react";
import type { Metadata } from "next";
import { PreviewBanner } from "@/components/admin/PreviewBanner";
import { AboutSection } from "@/components/sections/AboutSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import {
  getPublicChromeData,
  getPublicPortfolioBundle,
} from "@/lib/cms/public-data";

export async function generateMetadata(): Promise<Metadata> {
  const chrome = await getPublicChromeData();
  return {
    title: { absolute: chrome.metaTitle },
    description: chrome.metaDescription,
  };
}

async function PortfolioContent() {
  const bundle = await getPublicPortfolioBundle();
  const { data } = bundle;

  return (
    <>
      {bundle.previewMode ? <PreviewBanner redirectTo="/" /> : null}
      <HeroSection
        data={data.hero}
        githubUrl={bundle.githubUrl}
        linkedinUrl={bundle.linkedinUrl}
        linkedinLabel={bundle.linkedinLabel}
        otherLinks={bundle.otherSocialLinks}
        profileImageUrl={bundle.profileImageUrl}
        resumeButtonVisible={bundle.resumeButtonVisible}
      />
      {bundle.aboutVisible ? <AboutSection data={data.about} /> : null}
      {data.skillCategories.length > 0 ? (
        <SkillsSection categories={data.skillCategories} />
      ) : null}
      {data.experiences.length > 0 ? (
        <ExperienceSection items={data.experiences} />
      ) : null}
      {data.projects.length > 0 ? (
        <ProjectsSection projects={data.projects} />
      ) : null}
      {data.achievements.length > 0 ? (
        <AchievementsSection items={data.achievements} />
      ) : null}
      {data.research.length > 0 ? (
        <ResearchSection items={data.research} />
      ) : null}
      {data.education.length > 0 ? (
        <EducationSection items={data.education} />
      ) : null}
      {data.certificates.length > 0 ? (
        <CertificatesSection items={data.certificates} />
      ) : null}
      {bundle.contactVisible ? (
        <ContactSection data={data.contact} links={bundle.contactLinks} />
      ) : null}
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fafafa]" />}>
      <PortfolioContent />
    </Suspense>
  );
}
