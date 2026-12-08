alter table public.notes
  add column if not exists note_date date;

create unique index if not exists notes_user_note_date_key
  on public.notes (user_id, note_date);

drop policy if exists "Users can update their own notes" on public.notes;
create policy "Users can update their own notes"
  on public.notes for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
