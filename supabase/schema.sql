-- MP Media — Supabase Database Schema
-- Applied to project: rkwzgzpdclglnhbwsykn (mp-media)

create extension if not exists "pgcrypto";

create table if not exists public.creators (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  handle text not null,
  niche text not null,
  bio text not null default '',
  avatar_url text not null default '/avatars/dp-1.jpg',
  youtube_url text not null default '',
  youtube_subscribers text not null default '',
  youtube_subscribers_count integer not null default 0,
  instagram_url text not null default '',
  instagram_followers text not null default '0',
  instagram_followers_count integer not null default 0,
  engagement_rate text not null default '6.5%',
  location text not null default 'India',
  featured boolean not null default true,
  status text not null default 'approved' check (status in ('approved', 'paused')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.brand_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  company_name text not null,
  work_email text not null,
  whatsapp text not null default '',
  website_url text not null default '',
  integration_focus text not null default 'Brand Collaboration',
  budget_range text not null default '',
  objectives text not null,
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'approved', 'rejected')),
  admin_notes text not null default '',
  email_sent boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.creator_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  channel_name text not null,
  email text not null,
  whatsapp text not null default '',
  niche text not null,
  youtube_url text not null default '',
  youtube_subscribers text not null default '',
  instagram_url text not null default '',
  instagram_followers text not null default '0',
  bio_and_rates text not null,
  avatar_url text not null default '/avatars/dp-1.jpg',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_notes text not null default '',
  email_sent boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_creators_public_listing
  on public.creators (status, featured desc, instagram_followers_count desc);

create index if not exists idx_brand_applications_created
  on public.brand_applications (created_at desc);

create index if not exists idx_creator_applications_created
  on public.creator_applications (created_at desc);

alter table public.creators enable row level security;
alter table public.brand_applications enable row level security;
alter table public.creator_applications enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.creators to anon, authenticated;
grant insert on public.brand_applications to anon, authenticated;
grant insert on public.creator_applications to anon, authenticated;

create policy "Public can view approved creators"
  on public.creators for select
  to anon, authenticated
  using (status = 'approved');

create policy "Anyone can submit brand applications"
  on public.brand_applications for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) > 0
    and char_length(trim(company_name)) > 0
    and char_length(trim(work_email)) > 0
    and char_length(trim(objectives)) > 0
  );

create policy "Anyone can submit creator applications"
  on public.creator_applications for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) > 0
    and char_length(trim(channel_name)) > 0
    and char_length(trim(email)) > 0
    and char_length(trim(niche)) > 0
    and char_length(trim(bio_and_rates)) > 0
  );

grant select, insert, update, delete on public.creators to authenticated;
grant select, insert, update, delete on public.brand_applications to authenticated;
grant select, insert, update, delete on public.creator_applications to authenticated;

create policy "Admins can view all creators"
  on public.creators for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can insert creators"
  on public.creators for insert
  to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update creators"
  on public.creators for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete creators"
  on public.creators for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can view brand applications"
  on public.brand_applications for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update brand applications"
  on public.brand_applications for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete brand applications"
  on public.brand_applications for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can view creator applications"
  on public.creator_applications for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update creator applications"
  on public.creator_applications for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete creator applications"
  on public.creator_applications for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
