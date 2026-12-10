import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Muhammad Anis",
  shortName: "MA",
  title: "Muhammad Anis — Software Engineering & Full-Stack Portfolio",
  description:
    "Personal developer portfolio of Muhammad Anis — Software Engineering Student, Full-Stack Developer, and AI/ML Enthusiast.",
  resume: {
    pageUrl: "/resume",
    pdfUrl: "/resume.pdf",
    downloadFilename: "Muhammad-Anis-Resume.pdf",
    publicFileHint: "public/resume.pdf",
  },
  copyrightYear: "2026",
  navItems: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Achievements", href: "/#achievements" },
    { label: "Contact", href: "/#contact" },
  ],
  social: {
    github: "https://github.com/anis123muhammad",
    githubLabel: "github.com/anis123muhammad",
    linkedin: "https://linkedin.com/in/your-linkedin-placeholder",
    linkedinLabel: "LinkedIn (Placeholder)",
    email: "your.email@example.com",
  },
};
