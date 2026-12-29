-- LingoLeaf v9. Ejecútalo una vez en Supabase → SQL Editor (se puede repetir sin problema).
-- No borra ni cambia tus datos: agrega borrado de cuenta, límites, funciones rápidas y lecturas.
begin;

-- 1. Borrar la cuenta borra todo lo del usuario.
alter table public.profiles drop constraint if exists profiles_id_fkey;
alter table public.profiles add constraint profiles_id_fkey foreign key (id) references auth.users(id) on delete cascade;
alter table public.texts drop constraint if exists texts_owner_id_fkey;
alter table public.texts add constraint texts_owner_id_fkey foreign key (owner_id) references auth.users(id) on delete cascade;
alter table public.vocabulary drop constraint if exists vocabulary_text_id_fkey;
alter table public.vocabulary add constraint vocabulary_text_id_fkey foreign key (text_id) references public.texts(id) on delete set null;

create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin sesión'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- Borrar tus propias portadas (la app las quita antes de borrar la cuenta o el texto).
drop policy if exists "Users can see own text covers" on storage.objects;
create policy "Users can see own text covers" on storage.objects
  for select to authenticated using (bucket_id = 'text-covers' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Users can delete own text covers" on storage.objects;
create policy "Users can delete own text covers" on storage.objects
  for delete to authenticated using (bucket_id = 'text-covers' and (storage.foldername(name))[1] = auth.uid()::text);

-- 2. Constancia de aceptación de los términos.
alter table public.profiles add column if not exists terms_accepted_at timestamptz;

-- 3. Actividad del día: cada acción tiene un id, así que reenviarla (sin red) no suma dos veces.
create table if not exists public.study_events (
  user_id uuid not null references auth.users(id) on delete cascade,
  id uuid not null,
  day date not null,
  kind text not null check (kind in ('review', 'lesson', 'exam', 'reading', 'game', 'practice')),
  points int not null check (points between 0 and 30),
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);
create index if not exists study_events_day_idx on public.study_events (user_id, day);
alter table public.study_events enable row level security;
drop policy if exists "Own study events" on public.study_events;
create policy "Own study events" on public.study_events for select using (auth.uid() = user_id);
revoke insert, update, delete on public.study_events from anon, authenticated;

-- Suma puntos y racha. El día lo dice el teléfono del usuario, con un margen de un día por zona horaria
-- (y de una semana hacia atrás, por lo que se hizo sin conexión).
create or replace function public.record_study(p_id uuid, p_day date, p_kind text, p_points int) returns void
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  d date := least(greatest(p_day, current_date - 7), current_date + 1);
  pts int := least(30, greatest(0, p_points));
  used int;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  insert into public.study_events (user_id, id, day, kind, points) values (uid, p_id, d, p_kind, pts) on conflict do nothing;
  if not found then return; end if;
  select coalesce(words_seen, 0) into used from public.daily_stats where user_id = uid and date = d;
  if coalesce(used, 0) < 2000 then
    insert into public.daily_stats (user_id, date, words_seen) values (uid, d, pts)
    on conflict (user_id, date) do update set words_seen = coalesce(public.daily_stats.words_seen, 0) + excluded.words_seen;
  end if;
  update public.profiles set
    streak_days = case when last_active_date = d - 1 then coalesce(streak_days, 0) + 1 else 1 end,
    last_active_date = d
  where id = uid and (last_active_date is null or last_active_date < d);
end $$;
revoke all on function public.record_study(uuid, date, text, int) from public, anon;
grant execute on function public.record_study(uuid, date, text, int) to authenticated;

-- La racha y los puntos solo cambian con esa función, no escribiendo la tabla.
revoke insert, update, delete on public.profiles from anon, authenticated;
grant update (native_language, learning_languages, active_lang, onboarding_completed, terms_accepted_at) on public.profiles to authenticated;
revoke insert, update, delete on public.daily_stats from anon, authenticated;

-- 4. Un solo viaje a la base para abrir cualquier pantalla: perfil y repasos de hoy.
create index if not exists vocabulary_due_idx on public.vocabulary (user_id, language, due_date);
create or replace function public.app_session(p_start timestamptz) returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'profile', to_jsonb(p),
    'due', (select count(*) from public.vocabulary v where v.user_id = p.id and v.language = p.active_lang
      and v.due_date <= now() and (v.repetitions > 0 or v.last_reviewed_at is not null)),
    'fresh', (select count(*) from public.vocabulary v where v.user_id = p.id and v.language = p.active_lang
      and v.due_date <= now() and v.repetitions = 0 and v.last_reviewed_at is null),
    'started', (select count(*) from public.vocabulary v where v.user_id = p.id and v.language = p.active_lang
      and v.last_reviewed_at >= p_start and v.repetitions <= 1)
  ) from public.profiles p where p.id = auth.uid()
$$;
revoke all on function public.app_session(timestamptz) from public, anon;
grant execute on function public.app_session(timestamptz) to authenticated;

-- Todas las palabras del usuario en un idioma (sin el tope de 1000 filas por consulta).
create or replace function public.my_words(p_language text) returns jsonb
language sql stable security invoker set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'word', word, 'translation', translation, 'status', status, 'repetitions', repetitions)), '[]'::jsonb)
  from public.vocabulary where user_id = auth.uid() and language = p_language
$$;
create or replace function public.vocabulary_counts(p_language text) returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object('all', count(*), 'new', count(*) filter (where status = 'new'),
    'learning', count(*) filter (where status = 'learning'), 'known', count(*) filter (where status = 'known'))
  from public.vocabulary where user_id = auth.uid() and language = p_language
$$;
revoke all on function public.my_words(text), public.vocabulary_counts(text) from public, anon;
grant execute on function public.my_words(text), public.vocabulary_counts(text) to authenticated;

-- 5. Límites por usuario (lo que ya existe no se toca).
alter table public.texts drop constraint if exists texts_size;
alter table public.texts add constraint texts_size check (length(content) <= 60000 and length(title) <= 200) not valid;
alter table public.vocabulary drop constraint if exists vocabulary_size;
alter table public.vocabulary add constraint vocabulary_size
  check (length(word) <= 100 and length(translation) <= 600 and coalesce(length(context), 0) <= 1000) not valid;

create or replace function public.check_quota() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  n int;
begin
  if tg_table_name = 'texts' then
    if new.owner_id is null then return new; end if;
    select count(*) into n from public.texts where owner_id = new.owner_id;
    if n >= 300 then raise exception 'límite de textos' using errcode = 'P0001'; end if;
  elsif tg_table_name = 'vocabulary' then
    select count(*) into n from public.vocabulary where user_id = new.user_id;
    if n >= 20000 then raise exception 'límite de palabras' using errcode = 'P0001'; end if;
  else
    select count(*) into n from public.course_progress where user_id = new.user_id;
    if n >= 500 then raise exception 'límite de progreso' using errcode = 'P0001'; end if;
  end if;
  return new;
end $$;
revoke all on function public.check_quota() from public, anon, authenticated;
drop trigger if exists texts_quota on public.texts;
create trigger texts_quota before insert on public.texts for each row execute function public.check_quota();
drop trigger if exists vocabulary_quota on public.vocabulary;
create trigger vocabulary_quota before insert on public.vocabulary for each row execute function public.check_quota();
drop trigger if exists progress_quota on public.course_progress;
create trigger progress_quota before insert on public.course_progress for each row execute function public.check_quota();

-- 6. Errores de la app y reclamos. Cualquiera puede enviar; solo tú los lees, desde este panel.
create table if not exists public.app_errors (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  user_id uuid default auth.uid() references auth.users(id) on delete cascade,
  page text not null check (length(page) <= 200),
  message text not null check (length(message) <= 1000),
  digest text check (length(digest) <= 100),
  agent text check (length(agent) <= 300)
);
create table if not exists public.complaints (
  id bigint generated always as identity primary key,
  code uuid not null default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('reclamo', 'queja')),
  name text not null check (length(name) between 3 and 150),
  document text not null check (length(document) between 5 and 30),
  address text not null check (length(address) between 3 and 250),
  email text not null check (email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' and length(email) <= 200),
  phone text check (length(phone) <= 30),
  minor_guardian text check (length(minor_guardian) <= 150),
  item text not null check (length(item) between 2 and 300),
  amount text check (length(amount) <= 40),
  detail text not null check (length(detail) between 10 and 3000),
  request text not null check (length(request) between 3 and 2000)
);
alter table public.app_errors enable row level security;
alter table public.complaints enable row level security;
revoke all on public.app_errors, public.complaints from anon, authenticated;

create or replace function public.report_error(p_page text, p_message text, p_digest text, p_agent text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  -- Tope por hora: si algo falla en cadena, no llena la base.
  if (select count(*) from public.app_errors where created_at > now() - interval '1 hour') >= 200 then return; end if;
  insert into public.app_errors (user_id, page, message, digest, agent)
  values (auth.uid(), left(coalesce(p_page, ''), 200), left(coalesce(p_message, ''), 1000), left(p_digest, 100), left(p_agent, 300));
end $$;
create or replace function public.file_complaint(p jsonb) returns text
language plpgsql security definer set search_path = '' as $$
declare
  n bigint; at timestamptz;
begin
  if (select count(*) from public.complaints where created_at > now() - interval '1 hour') >= 60 then raise exception 'demasiados envíos'; end if;
  insert into public.complaints (kind, name, document, address, email, phone, minor_guardian, item, amount, detail, request)
  values (p->>'kind', trim(p->>'name'), trim(p->>'document'), trim(p->>'address'), trim(p->>'email'), nullif(trim(p->>'phone'), ''),
    nullif(trim(p->>'minor_guardian'), ''), trim(p->>'item'), nullif(trim(p->>'amount'), ''), trim(p->>'detail'), trim(p->>'request'))
  returning id, created_at into n, at;
  return lpad(n::text, 6, '0') || '-' || to_char(at at time zone 'America/Lima', 'YYYY');
end $$;
revoke all on function public.report_error(text, text, text, text), public.file_complaint(jsonb) from public;
grant execute on function public.report_error(text, text, text, text), public.file_complaint(jsonb) to anon, authenticated;

-- 7. Lecturas nuevas de nivel inicial.
alter table public.grammar_points add column if not exists explanation_lang text not null default 'es';
alter table public.comprehension_questions add column if not exists explanation_lang text not null default 'es';
--LECTURAS--
notify pgrst, 'reload schema';
commit;
