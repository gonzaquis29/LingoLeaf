// Genera los dos archivos SQL que se pegan en Supabase → SQL Editor, a partir de supabase/partes:
//   supabase/base_nueva.sql    para un proyecto de Supabase vacío: lo deja completo.
//   supabase/migration_v9.sql  para la base que ya existía con la versión 8. Se puede repetir.
// Uso: npm run sql
import { readFileSync, writeFileSync } from 'node:fs'
import { tokenizeText } from '../lib/tokenize.ts'
import fr from '../content/fr.mjs'
import zh from '../content/zh.mjs'
import * as v9 from '../content/lecturas-v9.mjs'
import distractors from '../content/distractores.mjs'

const file = (name) => readFileSync(new URL(`../supabase/partes/${name}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const q = (value) => `'${String(value).replace(/'/g, "''")}'`
const list = (values) => `array[${values.map(q).join(', ')}]`
const unwrap = (text) => text.replace(/^(begin|commit);$/gm, '')

function readings(byLanguage) {
  const sql = []
  for (const [language, texts] of byLanguage) {
    for (const text of texts) {
    const { sentences, tokens } = tokenizeText(text.content, language)
    const words = tokens.filter((t) => t.isWordLike).length
    const id = `(select id from texts where title = ${q(text.title)} and source_type = 'curated' limit 1)`
    sql.push(`insert into texts (title, content, language, level, source, word_count, source_type)
select ${q(text.title)}, ${q(text.content)}, ${q(language)}, ${q(text.level)}, 'original', ${words}, 'curated'
where not exists (select 1 from texts where title = ${q(text.title)});`)
    text.q.forEach(([question, options, correct], position) => {
      sql.push(`insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select ${id}, ${position}, ${q(question)}, ${list(options)}, ${correct}, 'es'
where not exists (select 1 from comprehension_questions where text_id = ${id} and position = ${position} and explanation_lang = 'es');`)
    })
    for (const [fragment, title, body, question, options, correct] of text.g) {
      const index = sentences.findIndex((s) => s.includes(fragment))
      if (index < 0) throw new Error(`No encuentro "${fragment}" en ${text.title}`)
      sql.push(`insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select ${id}, ${index}, ${q(language)}, ${q(title)}, ${q(body)}, ${q(question)}, ${list(options)}, ${correct}, 'es'
where not exists (select 1 from grammar_points where text_id = ${id} and title = ${q(title)} and explanation_lang = 'es');`)
    }
  }
  }
  return sql.join('\n')
}

const sql = []

sql.push('\n-- 1) Explicaciones y preguntas en otros idiomas', file('migration_v6_i18n_content.sql'))
const i18n = JSON.parse(file('i18n_content.json'))
for (const g of i18n.grammar) {
  for (const [lang, tr] of Object.entries(g.translations)) {
    sql.push(`insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, ${q(tr.title)}, ${q(tr.body)}, ${q(tr.quiz_question)}, ${list(tr.quiz_options)}, b.quiz_correct_index, ${q(lang)}
from grammar_points b join texts t on t.id = b.text_id
where t.title = ${q(g.text_title)} and b.sentence_index = ${Number(g.sentence_index)} and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = ${q(lang)});`)
  }
}
for (const item of i18n.questions) {
  for (const [lang, tr] of Object.entries(item.translations)) {
    sql.push(`insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, ${q(tr.question)}, ${list(tr.options)}, b.correct_index, ${q(lang)}
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = ${q(item.text_title)} and b.position = ${Number(item.position)} and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = ${q(lang)});`)
  }
}

sql.push('\n-- 2) Permisos del catálogo y de las portadas', file('migration_v7_security.sql'))
sql.push(`update storage.buckets set file_size_limit = 2097152, allowed_mime_types = array['image/png','image/jpeg','image/webp','image/gif'] where id = 'text-covers';`)

sql.push('\n-- 3) Doce lecturas nuevas (francés y chino)')
sql.push(readings([['fr', fr], ['zh', zh]]))

sql.push('\n-- 4) Ejercicios donde la respuesta correcta se adivinaba por ser la más larga')
for (const [id, [index, text]] of Object.entries(distractors)) {
  sql.push(`update comprehension_questions set options[${index + 1}] = ${q(text)} where id = ${q(id)};`)
}

sql.push('\n-- Lecturas de dominio público con audio de LibriVox', unwrap(file('audio_lecturas.sql')))

sql.push(`
-- 5) "Le Petit Prince" sale del catálogo (no se borra): sigue protegido en Francia y Estados Unidos.
update texts set source_type = 'archived', is_public = false where title = 'Le Petit Prince — Chapitre I';

-- 6) Vaciar la caché de traducciones, que tenía errores guardados. Se vuelve a llenar sola.
delete from translations_cache;

`)

const migration = file('migration_v9.sql').replace('--LECTURAS--', () => readings([['fr', v9.fr], ['zh', v9.zh]]))
const out = (name, text) => writeFileSync(new URL(`../supabase/${name}`, import.meta.url), text)
out('migration_v9.sql', migration)
out(
  'base_nueva.sql',
  ['-- Generado por scripts/build-sql.mjs. Solo para un proyecto de Supabase vacío: pegar entero en SQL Editor y pulsar Run.', 'begin;', unwrap(file('init.sql')), ...sql, unwrap(file('migration_v8_rediseno.sql')), unwrap(migration), 'commit;', ''].join('\n')
)
console.log('supabase/base_nueva.sql y supabase/migration_v9.sql')
