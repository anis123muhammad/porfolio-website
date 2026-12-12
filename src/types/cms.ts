export type PublishStatus = "draft" | "published";

export interface CmsSocialLink {
  label: string;
  url: string;
}

export interface CmsHighlight {
  label: string;
  value: string;
}

export interface CmsSiteProfile {
  id: string;
  full_name: string;
  professional_title: string;
  role_tagline: string;
  short_intro: string;
  hero_description: string;
  profile_image_url: string | null;
  resume_button_visible: boolean;
  resume_button_label: string;
  primary_cta_label: string;
  primary_cta_href: string;
  github_url: string;
  linkedin_url: string;
  email: string;
  other_social_links: CmsSocialLink[];
  availability_note: string;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsAboutSection {
  id: string;
  eyebrow: string;
  heading: string;
  short_bio: string;
  detailed_bio: string;
  professional_focus: string;
  interests: string[];
  additional_paragraphs: string[];
  highlights: CmsHighlight[];
  is_visible: boolean;
  display_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsSkillCategory {
  id: string;
  title: string;
  description: string;
  is_visible: boolean;
  display_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsSkill {
  id: string;
  category_id: string;
  name: string;
  icon_name: string | null;
  proficiency_level: string | null;
  short_description: string | null;
  is_visible: boolean;
  display_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsGalleryImage {
  url: string;
  caption: string;
}

export interface CmsExperience {
  /** Absent until migration 003 has been run. */
  gallery_images?: CmsGalleryImage[];
  id: string;
  company_name: string;
  company_logo_url: string | null;
  role_title: string;
  employment_type: string;
  location: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  short_overview: string;
  responsibilities: string[];
  contributions: string[];
  technologies: string[];
  related_projects: string[];
  outcomes: string[];
  additional_details: string;
  display_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsProject {
  id: string;
  title: string;
  slug: string;
  short_summary: string;
  full_description: string;
  problem_solved: string;
  solution: string;
  role_contribution: string;
  technologies: string[];
  cover_image_url: string | null;
  gallery_images: string[];
  github_url: string;
  live_url: string;
  docs_url: string;
  video_url: string;
  is_featured: boolean;
  project_status: string;
  display_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsAchievement {
  id: string;
  event_name: string;
  organizer: string;
  participation_role: string;
  event_date: string;
  category: string;
  description: string;
  result_ranking: string;
  certificate_media_url: string | null;
  related_project: string;
  related_project_url: string;
  additional_details: string;
  display_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsResearch {
  id: string;
  title: string;
  slug: string;
  research_area: string;
  short_overview: string;
  full_description: string;
  problem_statement: string;
  methodology: string;
  technologies: string[];
  dataset_description: string;
  collaborators: string[];
  supervisor: string;
  research_status: string;
  paper_url: string;
  repo_url: string;
  related_images: string[];
  display_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsEducation {
  id: string;
  institution: string;
  institution_logo_url: string | null;
  degree_program: string;
  field_of_study: string;
  start_year: string;
  end_year: string;
  is_current: boolean;
  grade_cgpa: string;
  description: string;
  achievements: string[];
  relevant_courses: string[];
  display_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsCertificate {
  id: string;
  title: string;
  issuing_organization: string;
  issue_date: string;
  expiration_date: string;
  credential_id: string;
  credential_url: string;
  certificate_image_url: string | null;
  certificate_pdf_url: string | null;
  related_skills: string[];
  description: string;
  display_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsContactSettings {
  id: string;
  eyebrow: string;
  heading: string;
  intro_text: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  additional_links: CmsSocialLink[];
  cta_text: string;
  cta_url: string;
  is_visible: boolean;
  footer_text: string;
  copyright_text: string;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsNavigationItem {
  id: string;
  label: string;
  href: string;
  display_order: number;
  is_visible: boolean;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsResumeDocument {
  id: string;
  filename: string;
  file_url: string;
  storage_path: string;
  button_label: string;
  is_visible: boolean;
  is_active: boolean;
  file_size_bytes: number | null;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface CmsSiteSettings {
  id: string;
  site_name: string;
  short_name: string;
  meta_title: string;
  meta_description: string;
  resume_button_label: string;
  resume_button_visible: boolean;
  maintenance_mode: boolean;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}
