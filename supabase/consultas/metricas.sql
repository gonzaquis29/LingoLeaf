-- Las cuatro cifras que dicen si LingoLeaf funciona. Solo lee: no cambia nada.
-- Se pega en el editor SQL de Supabase; cada consulta se puede correr sola. Días en hora de Lima.
-- No muestra correos ni nombres.

-- 1. De los que se registran cada semana, ¿cuántos eligen idioma y cuántos terminan una lección?
select date_trunc('week', p.created_at at time zone 'America/Lima')::date as semana,
       count(*) as registrados,
       count(*) filter (where p.onboarding_completed) as eligieron_idioma,
       count(*) filter (where l.primera is not null) as terminaron_una_leccion,
       count(*) filter (where l.primera < p.created_at + interval '1 day') as la_terminaron_el_primer_dia
from profiles p
left join (select user_id, min(created_at) as primera from study_events where kind = 'lesson' group by user_id) l on l.user_id = p.id
group by 1 order by 1 desc;

-- 2. ¿Vuelven? Porcentaje que estudió al día siguiente y siete días después de registrarse.
-- Solo cuenta a quienes ya les llegó ese día.
with alta as (
  select id, (created_at at time zone 'America/Lima')::date as dia from profiles
), hoy as (
  select (now() at time zone 'America/Lima')::date as dia
)
select date_trunc('week', a.dia)::date as semana,
       count(*) as registrados,
       round(100.0 * count(*) filter (where exists (select 1 from study_events e where e.user_id = a.id and e.day = a.dia + 1))
         / nullif(count(*) filter (where a.dia + 1 < hoy.dia), 0)) as vuelven_dia_1_pct,
       round(100.0 * count(*) filter (where exists (select 1 from study_events e where e.user_id = a.id and e.day = a.dia + 7))
         / nullif(count(*) filter (where a.dia + 7 < hoy.dia), 0)) as vuelven_dia_7_pct
from alta a cross join hoy
group by 1 order by 1 desc;

-- 3. ¿En qué lección y parte se quedan? Lecciones empezadas y nunca terminadas.
-- parte: 1 palabras, 2 diálogo, 3 gramática, 4 escucha, 5 hablar y escribir, 6 práctica.
select replace(c.key, 'lf-step-', '') as leccion,
       c.value::int + 1 as parte,
       count(*) as personas
from course_progress c
where c.key like 'lf-step-%'
  and not exists (
    select 1 from course_progress d
    where d.user_id = c.user_id and d.key = 'lf-course-done'
      and replace(c.key, 'lf-step-', '') = any (select split_part(x, '@', 1) from unnest(string_to_array(d.value, ',')) x))
group by 1, 2 order by personas desc limit 30;

-- 4. ¿Recuerdan? De las palabras repasadas al menos una vez, cuántas aguantan ya más de una y tres semanas.
select language as idioma,
       count(distinct user_id) as personas,
       count(*) as palabras_repasadas,
       round(100.0 * count(*) filter (where interval_days >= 7) / count(*)) as mas_de_una_semana_pct,
       round(100.0 * count(*) filter (where interval_days >= 21) / count(*)) as mas_de_tres_semanas_pct
from vocabulary
where last_reviewed_at is not null
group by 1 order by 1;
