-- LingoLeaf: ejecútalo una vez en el SQL Editor de Supabase (se puede repetir sin problema).

-- 1. Progreso del curso guardado en tu cuenta (antes solo quedaba en cada navegador).
create table if not exists course_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  key text not null check (key like 'lf-%' and length(key) <= 80),
  value text not null check (length(value) <= 200000),
  updated_at timestamptz default now(),
  primary key (user_id, key)
);
alter table course_progress enable row level security;
drop policy if exists "Own course progress" on course_progress;
create policy "Own course progress" on course_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 2. Nadie puede publicar un texto visible para todos.
drop policy if exists "Users can insert own texts" on texts;
create policy "Users can insert own texts" on texts for insert
  with check (auth.uid() = owner_id and is_public = false and source_type = 'user');
drop policy if exists "Users can update own texts" on texts;
create policy "Users can update own texts" on texts for update
  using (auth.uid() = owner_id) with check (auth.uid() = owner_id and is_public = false and source_type = 'user');

-- 3. Borrar tus propios textos.
drop policy if exists "Users can delete own texts" on texts;
create policy "Users can delete own texts" on texts for delete using (auth.uid() = owner_id and source_type = 'user');
