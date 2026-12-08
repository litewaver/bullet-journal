create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  content text not null default '',
  legacy_id text,
  created_at timestamptz not null default now(),
  constraint notes_user_legacy_id_key unique (user_id, legacy_id)
);

create index if not exists notes_user_created_at_idx
  on public.notes (user_id, created_at desc);

alter table public.notes enable row level security;

drop policy if exists "Users can read their own notes" on public.notes;
create policy "Users can read their own notes"
  on public.notes for select
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can add their own notes" on public.notes;
create policy "Users can add their own notes"
  on public.notes for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own notes" on public.notes;
create policy "Users can delete their own notes"
  on public.notes for delete
  using ((select auth.uid()) = user_id);
