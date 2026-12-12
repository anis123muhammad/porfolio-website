export interface HeroData {
  eyebrow: string;
  name: string;
  role: string;
  summary: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  availabilityNote: string;
  profileImagePlaceholderLabel: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
}

export interface AboutData {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  highlights: AboutHighlight[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  technologies?: string[];
  outcomes?: string[];
  logoUrl?: string;
  images?: { url: string; caption: string }[];
  isPlaceholder?: boolean;
}

export interface ProjectItem {
  title: string;
  summary: string;
  problem?: string;
  role?: string;
  stack: string[];
  thumbnailLabel: string;
  imageUrl?: string;
  githubUrl: string;
  liveUrl?: string;
  status: string;
  isPlaceholder?: boolean;
}

export interface AchievementItem {
  title: string;
  issuer: string;
  date?: string;
  category: string;
  role?: string;
  result?: string;
  description: string;
  linkUrl?: string;
  linkLabel?: string;
  isPlaceholder?: boolean;
}

export interface ResearchItem {
  title: string;
  domain: string;
  status: string;
  summary: string;
  tags: string[];
  linkUrl?: string;
  isPlaceholder?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
  coursework: string[];
  isPlaceholder?: boolean;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  credentialLabel: string;
  credentialUrl: string;
  isPlaceholder?: boolean;
}

export interface ContactData {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
}

export interface ResumePageData {
  eyebrow: string;
  title: string;
  description: string;
  backLabel: string;
  downloadLabel: string;
  openInNewTabLabel: string;
  previewLabel: string;
  missingTitle: string;
  missingDescription: string;
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  skillCategories: SkillCategory[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  research: ResearchItem[];
  education: EducationItem[];
  certificates: CertificateItem[];
  contact: ContactData;
  resumePage: ResumePageData;
}
