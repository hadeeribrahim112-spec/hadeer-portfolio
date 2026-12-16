-- Hadeer Ibrahim Portfolio CMS
-- Run this entire script in Supabase > SQL Editor > New query.

create table if not exists public.projects (
  id text primary key,
  title text not null default '',
  "arTitle" text not null default '',
  category text not null default '',
  "arCategory" text not null default '',
  year text not null default '',
  color text not null default '#ff7417',
  type text not null default 'book',
  description text not null default '',
  "arDescription" text not null default '',
  featured boolean not null default false,
  image_url text not null default '',
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects" on public.projects for select using (true);
drop policy if exists "Authenticated admins manage projects" on public.projects;
create policy "Authenticated admins manage projects" on public.projects for all to authenticated using (true) with check (true);

grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

create table if not exists public.site_settings (
  id text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings" on public.site_settings for select using (true);
drop policy if exists "Authenticated admins manage site settings" on public.site_settings;
create policy "Authenticated admins manage site settings" on public.site_settings for all to authenticated using (true) with check (true);
grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;

-- Public image bucket for portfolio artwork. Only signed-in users can upload/manage files.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-media', 'portfolio-media', true, 52428800, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists "Public can view portfolio media" on storage.objects;
create policy "Public can view portfolio media" on storage.objects for select using (bucket_id = 'portfolio-media');
drop policy if exists "Authenticated admins upload portfolio media" on storage.objects;
create policy "Authenticated admins upload portfolio media" on storage.objects for insert to authenticated with check (bucket_id = 'portfolio-media');
drop policy if exists "Authenticated admins update portfolio media" on storage.objects;
create policy "Authenticated admins update portfolio media" on storage.objects for update to authenticated using (bucket_id = 'portfolio-media') with check (bucket_id = 'portfolio-media');
drop policy if exists "Authenticated admins delete portfolio media" on storage.objects;
create policy "Authenticated admins delete portfolio media" on storage.objects for delete to authenticated using (bucket_id = 'portfolio-media');
