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
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Le chat du boulanger', 'Dans ma rue, il y a une boulangerie. Le boulanger s''appelle Paul. Il a un gros chat orange, Croissant. Croissant dort devant la porte toute la journée. Les enfants l''adorent. Ils disent « Bonjour, Croissant ! » et le chat ouvre un œil. Aujourd''hui, le chat n''est pas devant la porte. Paul est inquiet. Il cherche dans la rue, dans le parc et sous les voitures. Il ne trouve rien. À midi, une dame arrive avec une boîte. Dans la boîte, il y a Croissant et trois petits chats. Paul rit : « Croissant est une fille ! »', 'fr', 'A1', 'original', 95, 'curated'
where not exists (select 1 from texts where title = 'Le chat du boulanger');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le chat du boulanger' and source_type = 'curated' limit 1), 0, '¿Dónde duerme el gato?', array['En el parque', 'Delante de la puerta', 'Debajo de un auto'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le chat du boulanger' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le chat du boulanger' and source_type = 'curated' limit 1), 1, '¿Por qué está preocupado Paul?', array['El gato no está', 'No tiene pan', 'La tienda está cerrada'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le chat du boulanger' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le chat du boulanger' and source_type = 'curated' limit 1), 2, '¿Qué descubre al final?', array['El gato está enfermo', 'El gato es de la señora', 'Croissant es hembra'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le chat du boulanger' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Le chat du boulanger' and source_type = 'curated' limit 1), 7, 'fr', 'La negación', 'Ne va delante del verbo y pas detrás. Ante vocal, ne se vuelve n''.', '«No es grande» es…', array['Il n''est pas grand', 'Il est ne pas grand', 'Il pas n''est grand'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Le chat du boulanger' and source_type = 'curated' limit 1) and title = 'La negación' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Le chat du boulanger' and source_type = 'curated' limit 1), 9, 'fr', 'Preposiciones de lugar', 'Devant (delante de), dans (dentro de) y sous (debajo de) van directamente antes del nombre, sin de.', '«Debajo de la mesa» es…', array['sous de la table', 'sous la table', 'dans la table'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Le chat du boulanger' and source_type = 'curated' limit 1) and title = 'Preposiciones de lugar' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Une matinée au marché', 'Le dimanche, je vais au marché avec ma grand-mère. Nous partons à neuf heures. Elle prend un grand sac et une liste. D''abord, nous achetons des légumes : des carottes, des tomates et une salade. Ensuite, ma grand-mère choisit un poisson. Elle regarde ses yeux : « Il est frais ! » Moi, je préfère le vendeur de fromages, parce qu''il me donne toujours un petit morceau. Je dis : « C''est délicieux, merci ! » Ma grand-mère achète du fromage et des fleurs. À la fin, le sac est très lourd. C''est moi qui le porte. Mais à midi, nous mangeons bien.', 'fr', 'A1', 'original', 101, 'curated'
where not exists (select 1 from texts where title = 'Une matinée au marché');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Une matinée au marché' and source_type = 'curated' limit 1), 0, '¿Qué día van al mercado?', array['El sábado', 'El lunes', 'El domingo'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Une matinée au marché' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Une matinée au marché' and source_type = 'curated' limit 1), 1, '¿Por qué le gusta el vendedor de quesos?', array['Le regala un trocito', 'Es su tío', 'Vende barato'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Une matinée au marché' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Une matinée au marché' and source_type = 'curated' limit 1), 2, '¿Quién lleva la bolsa?', array['La abuela', 'El narrador', 'El vendedor'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Une matinée au marché' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Une matinée au marché' and source_type = 'curated' limit 1), 3, 'fr', 'El plural des', 'Des es el plural de un y une. En español muchas veces no se traduce: des tomates, «tomates».', 'El plural de «une fleur» es…', array['les fleur', 'des fleurs', 'une fleurs'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Une matinée au marché' and source_type = 'curated' limit 1) and title = 'El plural des' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Une matinée au marché' and source_type = 'curated' limit 1), 0, 'fr', 'À + le = au', 'À se une con le y forma au; con les forma aux. Con la y l'' no cambia: à la gare, à l''école.', 'Completa: Je vais ___ cinéma.', array['à le', 'à la', 'au'], 2, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Une matinée au marché' and source_type = 'curated' limit 1) and title = 'À + le = au' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'La clé perdue', 'Il est dix-huit heures. Marie est devant sa porte, mais elle n''a pas sa clé. Elle cherche dans son sac : un livre, un stylo, des lunettes, une pomme. Pas de clé. Elle téléphone à son mari. « Où es-tu ? » « Je suis au travail. Je rentre à vingt heures. » Marie est fatiguée et elle a froid. Son voisin, monsieur Roy, ouvre sa porte. « Vous voulez un thé ? » Marie dit oui. Ils parlent de musique et de voyages. À vingt heures, son mari arrive. « Pauvre Marie ! » Marie sourit : « Non, j''ai passé une très bonne soirée. Et regarde : la clé est dans mon manteau ! »', 'fr', 'A1', 'original', 104, 'curated'
where not exists (select 1 from texts where title = 'La clé perdue');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'La clé perdue' and source_type = 'curated' limit 1), 0, '¿Qué busca Marie?', array['Sus lentes', 'Su llave', 'Su teléfono'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'La clé perdue' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'La clé perdue' and source_type = 'curated' limit 1), 1, '¿Quién la ayuda?', array['Un vecino', 'Su hermana', 'Un policía'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'La clé perdue' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'La clé perdue' and source_type = 'curated' limit 1), 2, '¿Dónde estaba la llave?', array['En el bolso', 'En casa del vecino', 'En su abrigo'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'La clé perdue' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'La clé perdue' and source_type = 'curated' limit 1), 8, 'fr', 'Tener frío', 'Froid, chaud, faim, soif y peur se dicen con avoir: j''ai froid, elle a faim.', '«Tengo hambre» es…', array['Je suis faim', 'J''ai faim', 'Je fais faim'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'La clé perdue' and source_type = 'curated' limit 1) and title = 'Tener frío' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'La clé perdue' and source_type = 'curated' limit 1), 2, 'fr', 'Son, sa, ses', 'El posesivo concuerda con la cosa, no con la persona: son sac, sa clé, ses lunettes.', 'Completa: Marie cherche ___ clé.', array['son', 'ses', 'sa'], 2, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'La clé perdue' and source_type = 'curated' limit 1) and title = 'Son, sa, ses' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Le vélo bleu', 'Quand j''avais dix ans, je voulais un vélo bleu. Il coûtait trop cher pour mes parents. Alors, j''ai décidé de travailler. Tous les samedis, je lavais les voitures des voisins. Je gagnais deux euros par voiture. Mon frère riait : « Tu vas finir dans dix ans ! » Au bout de six mois, j''avais presque assez d''argent. Un matin, je suis allé au magasin, mais le vélo n''était plus là. Quelqu''un l''avait acheté la veille. Je suis rentré très triste. Dans le jardin, sous un drap, il y avait quelque chose. C''était le vélo bleu. Mon frère l''avait payé avec ses économies. « Avec ton argent, a-t-il dit, tu peux m''offrir une glace. »', 'fr', 'A2', 'original', 120, 'curated'
where not exists (select 1 from texts where title = 'Le vélo bleu');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le vélo bleu' and source_type = 'curated' limit 1), 0, '¿Cómo ganaba dinero?', array['Vendía helados', 'Lavaba autos', 'Cuidaba niños'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le vélo bleu' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le vélo bleu' and source_type = 'curated' limit 1), 1, '¿Qué pasó cuando fue a la tienda?', array['La bicicleta ya no estaba', 'Era más cara', 'Estaba cerrada'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le vélo bleu' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le vélo bleu' and source_type = 'curated' limit 1), 2, '¿Quién compró la bicicleta?', array['Un vecino', 'Sus padres', 'Su hermano'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le vélo bleu' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Le vélo bleu' and source_type = 'curated' limit 1), 3, 'fr', 'Imparfait para costumbres', 'Lo que se hacía muchas veces va en imparfait. La señal suele ser tous les samedis, souvent o toujours.', '¿Cuál es una costumbre?', array['Je suis allé au magasin', 'Je jouais au foot le lundi', 'J''ai vu Paul'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Le vélo bleu' and source_type = 'curated' limit 1) and title = 'Imparfait para costumbres' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Le vélo bleu' and source_type = 'curated' limit 1), 7, 'fr', 'Ne… plus', 'Ne… plus significa «ya no». Plus ocupa el lugar de pas.', '«Ya no trabaja» es…', array['Il ne travaille plus', 'Il travaille plus pas', 'Il ne plus travaille'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Le vélo bleu' and source_type = 'curated' limit 1) and title = 'Ne… plus' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Trois jours sans téléphone', 'La semaine dernière, mon téléphone est tombé dans l''eau. Le réparateur m''a dit : « Il sera prêt dans trois jours. » Le premier jour, j''ai cherché mon téléphone dans ma poche au moins cinquante fois. Je ne savais pas l''heure et je ne connaissais aucun numéro par cœur. Le deuxième jour, je me suis perdue en ville. J''ai demandé mon chemin à un vieux monsieur, qui m''a accompagnée jusqu''à la place. Nous avons parlé de son enfance dans le quartier. Le troisième jour, j''ai lu un livre entier dans le train. Quand j''ai récupéré mon téléphone, il y avait deux cents messages. Un seul était important : ma mère m''invitait à déjeuner.', 'fr', 'A2', 'original', 119, 'curated'
where not exists (select 1 from texts where title = 'Trois jours sans téléphone');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Trois jours sans téléphone' and source_type = 'curated' limit 1), 0, '¿Qué le pasó al teléfono?', array['Se cayó al agua', 'Se lo robaron', 'Lo olvidó en el tren'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Trois jours sans téléphone' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Trois jours sans téléphone' and source_type = 'curated' limit 1), 1, '¿Quién la acompañó hasta la plaza?', array['Su madre', 'Un señor mayor', 'El reparador'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Trois jours sans téléphone' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Trois jours sans téléphone' and source_type = 'curated' limit 1), 2, '¿Cuántos mensajes eran importantes?', array['Doscientos', 'Ninguno', 'Uno'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Trois jours sans téléphone' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Trois jours sans téléphone' and source_type = 'curated' limit 1), 4, 'fr', 'Pronominales en pasado', 'Usan être y el participio concuerda con el sujeto: elle s''est perdue, ils se sont perdus.', 'Completa: Elle s''___ levée tôt.', array['a', 'est', 'ai'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Trois jours sans téléphone' and source_type = 'curated' limit 1) and title = 'Pronominales en pasado' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Trois jours sans téléphone' and source_type = 'curated' limit 1), 5, 'fr', 'El relativo qui', 'Qui reemplaza al sujeto y le sigue un verbo: un monsieur qui parle.', 'Completa: une amie ___ habite ici', array['que', 'où', 'qui'], 2, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Trois jours sans téléphone' and source_type = 'curated' limit 1) and title = 'El relativo qui' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Le jardin de la gare', 'Il y a cinq ans, la petite gare de Sauve était triste. Les trains passaient encore, mais il n''y avait plus d''employés. Les murs étaient sales et les gens attendaient sans se parler. Un jour, Odile, une ancienne infirmière, a planté trois rosiers près du quai. La semaine suivante, un voyageur a apporté des tulipes. Puis des élèves ont peint un banc en jaune. Aujourd''hui, la gare a le plus beau jardin de la région. Chaque voyageur peut arroser une plante en attendant son train. Il y a même des touristes qui descendent seulement pour prendre une photo. Odile dit : « Le train a toujours dix minutes de retard. C''est parfait pour les fleurs. »', 'fr', 'A2', 'original', 116, 'curated'
where not exists (select 1 from texts where title = 'Le jardin de la gare');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le jardin de la gare' and source_type = 'curated' limit 1), 0, '¿Quién empezó el jardín?', array['Una antigua enfermera', 'Un viajero', 'Los alumnos'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le jardin de la gare' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le jardin de la gare' and source_type = 'curated' limit 1), 1, '¿Qué hicieron los alumnos?', array['Regaron las rosas', 'Limpiaron los muros', 'Pintaron un banco'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le jardin de la gare' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le jardin de la gare' and source_type = 'curated' limit 1), 2, '¿Por qué dice Odile que el retraso es perfecto?', array['Llegan más turistas', 'Da tiempo de regar', 'Hay menos trenes'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le jardin de la gare' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Le jardin de la gare' and source_type = 'curated' limit 1), 6, 'fr', 'El superlativo', 'Le, la o les + plus + adjetivo + de: le plus beau jardin de la région.', '«La ciudad más grande del país» es…', array['la plus grande ville du pays', 'la ville plus grande que pays', 'plus la grande ville du pays'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Le jardin de la gare' and source_type = 'curated' limit 1) and title = 'El superlativo' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Le jardin de la gare' and source_type = 'curated' limit 1), 0, 'fr', 'Il y a para el pasado', 'Con una duración, il y a significa «hace» y sitúa algo en el pasado: il y a deux jours.', '«Hace una semana» es…', array['depuis une semaine passé', 'une semaine a', 'il y a une semaine'], 2, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Le jardin de la gare' and source_type = 'curated' limit 1) and title = 'Il y a para el pasado' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '小狗去哪儿了', '小红有一只小狗，叫豆豆。豆豆很小，也很可爱。今天早上，小红去学校，豆豆在家睡觉。下午四点，小红回家。豆豆不在家！小红看了桌子下面，没有。她看了椅子后面，也没有。妈妈说：“你的书包呢？”小红看书包，书包在动。豆豆在书包里睡觉呢！小红笑了。妈妈也笑了。', 'zh', 'A1', 'original', 64, 'curated'
where not exists (select 1 from texts where title = '小狗去哪儿了');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '小狗去哪儿了' and source_type = 'curated' limit 1), 0, '¿Quién es Doudou?', array['Un gato', 'Un perrito', 'Un compañero'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '小狗去哪儿了' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '小狗去哪儿了' and source_type = 'curated' limit 1), 1, '¿A qué hora vuelve Xiaohong?', array['A las cuatro', 'A las ocho', 'A mediodía'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '小狗去哪儿了' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '小狗去哪儿了' and source_type = 'curated' limit 1), 2, '¿Dónde estaba Doudou?', array['Debajo de la mesa', 'En la escuela', 'En la mochila'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '小狗去哪儿了' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '小狗去哪儿了' and source_type = 'curated' limit 1), 0, 'zh', 'El clasificador 只', '只 se usa con la mayoría de los animales: 一只猫, 两只狗.', '«Tres gatos» es…', array['三猫', '三只猫', '三本猫'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '小狗去哪儿了' and source_type = 'curated' limit 1) and title = 'El clasificador 只' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '小狗去哪儿了' and source_type = 'curated' limit 1), 4, 'zh', '不在', 'Para decir que alguien no está en un lugar se usa 不在 + lugar.', '«Él no está en la escuela» es…', array['他不在学校', '他没学校', '他在不学校'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '小狗去哪儿了' and source_type = 'curated' limit 1) and title = '不在' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '在水果店', '星期天，我和爸爸去水果店。水果店不大，可是水果很多。爸爸问：“苹果多少钱一斤？”老板说：“五块。”爸爸说：“太贵了！四块，好吗？”老板说：“好，四块五。”爸爸买了三斤苹果。我想吃西瓜。老板给我一块西瓜，说：“你吃吃看，很甜。”真的很甜！爸爸又买了一个大西瓜。我们坐出租车回家，因为西瓜太重了。', 'zh', 'A1', 'original', 72, 'curated'
where not exists (select 1 from texts where title = '在水果店');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '在水果店' and source_type = 'curated' limit 1), 0, '¿Cuándo van a la frutería?', array['El domingo', 'El lunes', 'El sábado'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '在水果店' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '在水果店' and source_type = 'curated' limit 1), 1, '¿Cuánto pagan por medio kilo de manzanas?', array['4 yuanes', '5 yuanes', '4,5 yuanes'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '在水果店' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '在水果店' and source_type = 'curated' limit 1), 2, '¿Por qué vuelven en taxi?', array['Está lloviendo', 'La sandía pesa mucho', 'La tienda está lejos'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '在水果店' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '在水果店' and source_type = 'curated' limit 1), 4, 'zh', '太…了', '太 + adjetivo + 了 significa «demasiado».', '«Demasiado grande» es…', array['太大了', '大太了', '了太大'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '在水果店' and source_type = 'curated' limit 1) and title = '太…了' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '在水果店' and source_type = 'curated' limit 1), 2, 'zh', 'Preguntar el precio', '多少钱 va seguido de la unidad: 多少钱一斤, «¿cuánto el medio kilo?».', '¿Cómo preguntas el precio?', array['什么钱？', '几点钱？', '多少钱？'], 2, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '在水果店' and source_type = 'curated' limit 1) and title = 'Preguntar el precio' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '下雨天', '今天下雨了。我没有雨伞。我在学校门口等，等了十分钟，雨还很大。我的同学小华来了。她有一把大雨伞。她说：“我们一起走吧。”我很高兴。我们一起走，一起说话。小华的家很近，我的家很远。到了她家，她说：“雨伞给你，明天还我。”我说：“谢谢你！”回家以后，我给小华打电话：“我到家了。明天我请你喝茶！”', 'zh', 'A1', 'original', 81, 'curated'
where not exists (select 1 from texts where title = '下雨天');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '下雨天' and source_type = 'curated' limit 1), 0, '¿Qué problema tenía el narrador?', array['No tenía paraguas', 'Perdió el autobús', 'Estaba enfermo'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '下雨天' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '下雨天' and source_type = 'curated' limit 1), 1, '¿Quién vive más cerca?', array['El narrador', 'Xiaohua', 'Los dos igual'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '下雨天' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '下雨天' and source_type = 'curated' limit 1), 2, '¿A qué invita el narrador?', array['A comer', 'Al cine', 'A tomar té'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '下雨天' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '下雨天' and source_type = 'curated' limit 1), 5, 'zh', '吧 para proponer', '吧 al final propone algo con suavidad: 我们走吧, «vámonos».', '«Comamos juntos» es…', array['我们一起吃吗', '我们一起吃吧', '一起我们吧吃'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '下雨天' and source_type = 'curated' limit 1) and title = '吧 para proponer' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '下雨天' and source_type = 'curated' limit 1), 2, 'zh', 'Duración con 了', 'Verbo + 了 + tiempo indica cuánto duró: 等了十分钟.', '«Estudié una hora» es…', array['我学习了一个小时', '我一个小时了学习', '我了学习一个小时'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '下雨天' and source_type = 'curated' limit 1) and title = 'Duración con 了' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '爷爷学用手机', '爷爷今年七十岁了。上个月，爸爸送给他一个新手机。爷爷说：“太难了，我不会用。”我决定教他。第一天，我教他打电话。第二天，我教他发照片。爷爷学得很慢，可是他每天都练习。他把重要的事写在一个小本子上：先按这里，再按那里。上个星期我去外地上学，晚上收到一张照片。照片上是爷爷做的鱼，下面写着：“你不在家，鱼我自己吃了。”现在爷爷每天给我发很多照片，比我的朋友发得还多。', 'zh', 'A2', 'original', 99, 'curated'
where not exists (select 1 from texts where title = '爷爷学用手机');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '爷爷学用手机' and source_type = 'curated' limit 1), 0, '¿Quién le regaló el teléfono?', array['El nieto', 'El padre del narrador', 'Un amigo'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '爷爷学用手机' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '爷爷学用手机' and source_type = 'curated' limit 1), 1, '¿Dónde anota las cosas importantes?', array['En un cuadernito', 'En el teléfono', 'En una carta'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '爷爷学用手机' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '爷爷学用手机' and source_type = 'curated' limit 1), 2, '¿Qué había en la primera foto?', array['El abuelo', 'La casa', 'Un pescado'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '爷爷学用手机' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '爷爷学用手机' and source_type = 'curated' limit 1), 6, 'zh', 'Verbo + 得', '得 une el verbo con cómo se hace la acción: 学得很慢, 说得很好.', '«Corre rápido» es…', array['他跑得很快', '他得跑很快', '他很快得跑'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '爷爷学用手机' and source_type = 'curated' limit 1) and title = 'Verbo + 得' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '爷爷学用手机' and source_type = 'curated' limit 1), 10, 'zh', '比 con 还', 'A 比 B + 还 + adjetivo: «todavía más que B».', '«Él es aún más alto que yo» es…', array['他还高我', '他比我还高', '他比还我高'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '爷爷学用手机' and source_type = 'curated' limit 1) and title = '比 con 还' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '最好吃的面条', '我家旁边有一个很小的面馆，只有四张桌子。老板姓陈，他每天早上五点就开始做面条。有一天，电视上说这家店的面条是全城最好吃的。第二天，门口来了一百多个人。大家等了两个小时，有的人很生气。陈老板累极了，面条也没有以前好吃了。一个星期以后，他在门上写了几个字：“每天只卖八十碗。”很多人不高兴，可是我很高兴。现在面条又跟以前一样好吃了，陈老板也有时间跟客人聊天儿了。', 'zh', 'A2', 'original', 105, 'curated'
where not exists (select 1 from texts where title = '最好吃的面条');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '最好吃的面条' and source_type = 'curated' limit 1), 0, '¿Cuántas mesas tiene el local?', array['Cuatro', 'Ocho', 'Cien'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '最好吃的面条' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '最好吃的面条' and source_type = 'curated' limit 1), 1, '¿Qué pasó después de salir en televisión?', array['Cerró', 'Subió los precios', 'Llegó muchísima gente'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '最好吃的面条' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '最好吃的面条' and source_type = 'curated' limit 1), 2, '¿Qué decidió el señor Chen?', array['Abrir otro local', 'Vender solo 80 tazones al día', 'Contratar a dos personas'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '最好吃的面条' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '最好吃的面条' and source_type = 'curated' limit 1), 1, 'zh', '就: antes de lo esperado', '就 después de una hora indica que es temprano o rápido. Lo contrario es 才.', '«Ya a las seis se levanta» es…', array['他六点就起床', '他六点才起床', '他就六点起床了吗'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '最好吃的面条' and source_type = 'curated' limit 1) and title = '就: antes de lo esperado' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '最好吃的面条' and source_type = 'curated' limit 1), 8, 'zh', '跟…一样', 'A 跟 B 一样 + adjetivo: «igual de… que».', '«Igual de alto que su padre» es…', array['比爸爸一样高', '一样爸爸高', '跟爸爸一样高'], 2, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '最好吃的面条' and source_type = 'curated' limit 1) and title = '跟…一样' and explanation_lang = 'es');
notify pgrst, 'reload schema';
commit;
