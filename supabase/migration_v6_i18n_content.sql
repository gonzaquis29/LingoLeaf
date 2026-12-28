-- Contenido educativo en el idioma nativo del usuario.
--
-- Las explicaciones de gramática y las preguntas de comprensión estaban escritas solo en español.
-- Esta columna dice en qué idioma está cada fila. Lo existente queda como 'es'; las versiones en
-- en/fr/de/zh se cargan con `node scripts/seed-i18n-content.mjs` (ver supabase/i18n_content.json).
--
-- Ejecutar una vez en Supabase → SQL Editor. Es idempotente.

alter table grammar_points
  add column if not exists explanation_lang text not null default 'es';

alter table comprehension_questions
  add column if not exists explanation_lang text not null default 'es';

create index if not exists grammar_points_text_lang_idx
  on grammar_points (text_id, explanation_lang);

create index if not exists comprehension_questions_text_lang_idx
  on comprehension_questions (text_id, explanation_lang);
