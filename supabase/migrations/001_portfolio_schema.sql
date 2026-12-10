-- 001_portfolio_schema.sql
-- Portfolio CMS relational schema for Supabase PostgreSQL.

create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Trusted single-admin registry linked to Supabase auth.users
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role = 'admin'),
  created_at timestamptz not null default now()
);

-- Site Profile & Hero
create table if not exists public.site_profile (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  professional_title text not null default '',
  role_tagline text not null default '',
  short_intro text not null default '',
  hero_description text not null default '',
  profile_image_url text,
  resume_button_visible boolean not null default true,
  resume_button_label text not null default 'Resume',
  primary_cta_label text not null default 'View Projects',
  primary_cta_href text not null default '#projects',
  github_url text not null default '',
  linkedin_url text not null default '',
  email text not null default '',
  other_social_links jsonb not null default '[]'::jsonb,
  availability_note text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- About Section
create table if not exists public.about_sections (
  id uuid primary key default gen_random_uuid(),
  eyebrow text not null default 'About',
  heading text not null,
  short_bio text not null default '',
  detailed_bio text not null default '',
  professional_focus text not null default '',
  interests text[] not null default '{}',
  additional_paragraphs text[] not null default '{}',
  highlights jsonb not null default '[]'::jsonb,
  is_visible boolean not null default true,
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Skill Categories & Skills
create table if not exists public.skill_categories (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  is_visible boolean not null default true,
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.skill_categories(id) on delete cascade,
  name text not null,
  icon_name text,
  proficiency_level text,
  short_description text,
  is_visible boolean not null default true,
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Experience
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  company_logo_url text,
  role_title text not null,
  employment_type text not null default '',
  location text not null default '',
  start_date text not null default '',
  end_date text not null default '',
  is_current boolean not null default false,
  short_overview text not null default '',
  responsibilities text[] not null default '{}',
  contributions text[] not null default '{}',
  technologies text[] not null default '{}',
  related_projects text[] not null default '{}',
  outcomes text[] not null default '{}',
  additional_details text not null default '',
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_summary text not null default '',
  full_description text not null default '',
  problem_solved text not null default '',
  solution text not null default '',
  role_contribution text not null default '',
  technologies text[] not null default '{}',
  cover_image_url text,
  gallery_images text[] not null default '{}',
  github_url text not null default '',
  live_url text not null default '',
  docs_url text not null default '',
  video_url text not null default '',
  is_featured boolean not null default false,
  project_status text not null default 'Active',
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Achievements & Hackathons
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  organizer text not null default '',
  participation_role text not null default '',
  event_date text not null default '',
  category text not null default 'Achievement',
  description text not null default '',
  result_ranking text not null default '',
  certificate_media_url text,
  related_project text not null default '',
  related_project_url text not null default '',
  additional_details text not null default '',
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Research
create table if not exists public.research_entries (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  research_area text not null default '',
  short_overview text not null default '',
  full_description text not null default '',
  problem_statement text not null default '',
  methodology text not null default '',
  technologies text[] not null default '{}',
  dataset_description text not null default '',
  collaborators text[] not null default '{}',
  supervisor text not null default '',
  research_status text not null default 'In Progress',
  paper_url text not null default '',
  repo_url text not null default '',
  related_images text[] not null default '{}',
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Education
create table if not exists public.education_entries (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  institution_logo_url text,
  degree_program text not null,
  field_of_study text not null default '',
  start_year text not null default '',
  end_year text not null default '',
  is_current boolean not null default false,
  grade_cgpa text not null default '',
  description text not null default '',
  achievements text[] not null default '{}',
  relevant_courses text[] not null default '{}',
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Certificates
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuing_organization text not null default '',
  issue_date text not null default '',
  expiration_date text not null default '',
  credential_id text not null default '',
  credential_url text not null default '',
  certificate_image_url text,
  certificate_pdf_url text,
  related_skills text[] not null default '{}',
  description text not null default '',
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Contact & Footer
create table if not exists public.contact_settings (
  id uuid primary key default gen_random_uuid(),
  eyebrow text not null default 'Contact',
  heading text not null default 'Let''s connect.',
  intro_text text not null default '',
  email text not null default '',
  github_url text not null default '',
  linkedin_url text not null default '',
  additional_links jsonb not null default '[]'::jsonb,
  cta_text text not null default 'Send an Email',
  cta_url text not null default '',
  is_visible boolean not null default true,
  footer_text text not null default '',
  copyright_text text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Navigation Items
create table if not exists public.navigation_items (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  href text not null,
  display_order integer not null default 0,
  is_visible boolean not null default true,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Resume Documents
create table if not exists public.resume_documents (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  file_url text not null,
  storage_path text not null,
  button_label text not null default 'Download PDF',
  is_visible boolean not null default true,
  is_active boolean not null default true,
  file_size_bytes bigint,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Site Settings
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  site_name text not null default 'Muhammad Anis',
  short_name text not null default 'MA',
  meta_title text not null default '',
  meta_description text not null default '',
  resume_button_label text not null default 'Resume',
  resume_button_visible boolean not null default true,
  maintenance_mode boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Indexes for ordering and published filtering
create index if not exists idx_skills_category_order on public.skills(category_id, display_order);
create index if not exists idx_skill_categories_status_order on public.skill_categories(status, display_order);
create index if not exists idx_experiences_status_order on public.experiences(status, display_order);
create index if not exists idx_projects_status_order on public.projects(status, is_featured desc, display_order);
create index if not exists idx_achievements_status_order on public.achievements(status, display_order);
create index if not exists idx_research_status_order on public.research_entries(status, display_order);
create index if not exists idx_education_status_order on public.education_entries(status, display_order);
create index if not exists idx_certificates_status_order on public.certificates(status, display_order);
create index if not exists idx_navigation_status_order on public.navigation_items(status, display_order);
create index if not exists idx_resume_status_active on public.resume_documents(status, is_active);

-- Updated_at triggers
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'site_profile',
    'about_sections',
    'skill_categories',
    'skills',
    'experiences',
    'projects',
    'achievements',
    'research_entries',
    'education_entries',
    'certificates',
    'contact_settings',
    'navigation_items',
    'resume_documents',
    'site_settings'
  ] loop
    execute format(
      'drop trigger if exists trg_%I_updated_at on public.%I;
       create trigger trg_%I_updated_at
       before update on public.%I
       for each row execute function public.set_updated_at();',
      tbl, tbl, tbl, tbl
    );
  end loop;
end $$;
