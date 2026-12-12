-- 003_experience_gallery.sql
-- Up to two related images per experience entry, stored as
-- [{ "url": "...", "caption": "..." }]. Existing rows start with an empty list.
-- Safe to run more than once.

alter table public.experiences
  add column if not exists gallery_images jsonb not null default '[]'::jsonb;

alter table public.experiences
  drop constraint if exists experiences_gallery_images_max_two;

alter table public.experiences
  add constraint experiences_gallery_images_max_two
  check (
    case
      when jsonb_typeof(gallery_images) = 'array'
        then jsonb_array_length(gallery_images) <= 2
      else false
    end
  );

-- Make the API see the new column straight away.
notify pgrst, 'reload schema';
