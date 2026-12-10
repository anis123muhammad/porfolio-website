-- 002_rls_and_storage.sql
-- Row Level Security policies and Supabase Storage buckets.

create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

-- Lock down admin_users itself
alter table public.admin_users enable row level security;

drop policy if exists "Admin can read own admin record" on public.admin_users;
create policy "Admin can read own admin record"
  on public.admin_users for select
  to authenticated
  using (auth.uid() = user_id);

-- Public read (published only) + Admin full CRUD across all portfolio tables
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
    execute format('alter table public.%I enable row level security;', tbl);

    execute format('drop policy if exists "Public can read published %I" on public.%I;', tbl, tbl);
    execute format(
      'create policy "Public can read published %I"
       on public.%I for select
       to anon, authenticated
       using (status = ''published'' or public.is_portfolio_admin());',
      tbl, tbl
    );

    execute format('drop policy if exists "Admin can insert %I" on public.%I;', tbl, tbl);
    execute format(
      'create policy "Admin can insert %I"
       on public.%I for insert
       to authenticated
       with check (public.is_portfolio_admin());',
      tbl, tbl
    );

    execute format('drop policy if exists "Admin can update %I" on public.%I;', tbl, tbl);
    execute format(
      'create policy "Admin can update %I"
       on public.%I for update
       to authenticated
       using (public.is_portfolio_admin())
       with check (public.is_portfolio_admin());',
      tbl, tbl
    );

    execute format('drop policy if exists "Admin can delete %I" on public.%I;', tbl, tbl);
    execute format(
      'create policy "Admin can delete %I"
       on public.%I for delete
       to authenticated
       using (public.is_portfolio_admin());',
      tbl, tbl
    );
  end loop;
end $$;

-- Storage buckets (public read for published portfolio media; admin-only write/delete)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'portfolio-images',
    'portfolio-images',
    true,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
  ),
  (
    'portfolio-documents',
    'portfolio-documents',
    true,
    10485760,
    array['application/pdf']
  )
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read portfolio media" on storage.objects;
create policy "Public can read portfolio media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('portfolio-images', 'portfolio-documents'));

drop policy if exists "Admin can upload portfolio media" on storage.objects;
create policy "Admin can upload portfolio media"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id in ('portfolio-images', 'portfolio-documents')
    and public.is_portfolio_admin()
  );

drop policy if exists "Admin can update portfolio media" on storage.objects;
create policy "Admin can update portfolio media"
  on storage.objects for update
  to authenticated
  using (
    bucket_id in ('portfolio-images', 'portfolio-documents')
    and public.is_portfolio_admin()
  )
  with check (
    bucket_id in ('portfolio-images', 'portfolio-documents')
    and public.is_portfolio_admin()
  );

drop policy if exists "Admin can delete portfolio media" on storage.objects;
create policy "Admin can delete portfolio media"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id in ('portfolio-images', 'portfolio-documents')
    and public.is_portfolio_admin()
  );
