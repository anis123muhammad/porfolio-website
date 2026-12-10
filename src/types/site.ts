export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLinks {
  github: string;
  githubLabel: string;
  linkedin: string;
  linkedinLabel: string;
  email: string;
}

export interface ResumeConfig {
  pageUrl: string;
  pdfUrl: string;
  downloadFilename: string;
  publicFileHint: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  title: string;
  description: string;
  resume: ResumeConfig;
  copyrightYear: string;
  navItems: NavItem[];
  social: SocialLinks;
}
