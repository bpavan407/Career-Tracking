-- Run once in Supabase Dashboard -> SQL Editor.
create table if not exists public.career_sprint (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  ts bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.career_sprint enable row level security;

create policy "own row select" on public.career_sprint
  for select using (auth.uid() = user_id);
create policy "own row insert" on public.career_sprint
  for insert with check (auth.uid() = user_id);
create policy "own row update" on public.career_sprint
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Then: Authentication -> URL Configuration: set Site URL to your Vercel URL
-- and add http://localhost:4000 to Redirect URLs.
