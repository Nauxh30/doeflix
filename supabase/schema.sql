create extension if not exists "uuid-ossp";

create table if not exists public.collections (
  collection_id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text not null default '',
  cover_image text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.media (
  media_id uuid primary key default uuid_generate_v4(),
  collection_id uuid not null references public.collections(collection_id) on delete cascade,
  media_type text not null check (media_type in ('photo', 'video')),
  note text not null default '',
  location text,
  date date not null default current_date,
  favorite boolean not null default false,
  media_url text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists collections_updated_at on public.collections;
create trigger collections_updated_at before update on public.collections
for each row execute function public.set_updated_at();

drop trigger if exists media_updated_at on public.media;
create trigger media_updated_at before update on public.media
for each row execute function public.set_updated_at();

alter table public.collections enable row level security;
alter table public.media enable row level security;

create policy "Anyone can view collections" on public.collections for select using (true);
create policy "Anyone can view media" on public.media for select using (true);

create policy "Creator can insert collections" on public.collections for insert
with check (auth.jwt() ->> 'email' = current_setting('app.creator_email', true));
create policy "Creator can update collections" on public.collections for update
using (auth.jwt() ->> 'email' = current_setting('app.creator_email', true));
create policy "Creator can delete collections" on public.collections for delete
using (auth.jwt() ->> 'email' = current_setting('app.creator_email', true));

create policy "Creator can insert media" on public.media for insert
with check (auth.jwt() ->> 'email' = current_setting('app.creator_email', true));
create policy "Creator can update media" on public.media for update
using (auth.jwt() ->> 'email' = current_setting('app.creator_email', true));
create policy "Creator can delete media" on public.media for delete
using (auth.jwt() ->> 'email' = current_setting('app.creator_email', true));

-- In Supabase SQL editor, run this once with your email:
-- alter database postgres set app.creator_email = 'you@example.com';

-- Storage policies for bucket named memories:
create policy "Anyone can view memory files" on storage.objects for select using (bucket_id = 'memories');
create policy "Creator can upload memory files" on storage.objects for insert
with check (bucket_id = 'memories' and auth.jwt() ->> 'email' = current_setting('app.creator_email', true));
create policy "Creator can update memory files" on storage.objects for update
using (bucket_id = 'memories' and auth.jwt() ->> 'email' = current_setting('app.creator_email', true));
create policy "Creator can delete memory files" on storage.objects for delete
using (bucket_id = 'memories' and auth.jwt() ->> 'email' = current_setting('app.creator_email', true));

