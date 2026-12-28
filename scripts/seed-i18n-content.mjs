// Carga las traducciones de gramática y preguntas de comprensión (supabase/i18n_content.json).
// Requiere haber ejecutado supabase/migration_v6_i18n_content.sql. Es idempotente: si una
// traducción ya existe para ese texto + posición + idioma, no la duplica.
//
// Uso:  node --env-file=.env.local scripts/seed-i18n-content.mjs
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY
if (!url || !key) {
  console.error('Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY (usa --env-file=.env.local).')
  process.exit(1)
}
const sb = createClient(url, key, { auth: { persistSession: false } })
const data = JSON.parse(readFileSync(new URL('../supabase/i18n_content.json', import.meta.url), 'utf8'))

const probe = await sb.from('grammar_points').select('explanation_lang').limit(1)
if (probe.error) {
  console.error('Falta la columna explanation_lang. Ejecuta primero supabase/migration_v6_i18n_content.sql en el SQL Editor.')
  process.exit(1)
}

const { data: texts, error: textsError } = await sb.from('texts').select('id, title')
if (textsError) throw textsError
const textId = new Map(texts.map((t) => [t.title, t.id]))

let added = 0
let skipped = 0
let missing = 0

for (const g of data.grammar) {
  const id = textId.get(g.text_title)
  if (!id) { missing++; continue }
  const base = await sb.from('grammar_points').select('language, quiz_correct_index').eq('text_id', id).eq('sentence_index', g.sentence_index).eq('explanation_lang', 'es').maybeSingle()
  if (!base.data) { missing++; continue }
  for (const [lang, tr] of Object.entries(g.translations)) {
    const exists = await sb.from('grammar_points').select('id').eq('text_id', id).eq('sentence_index', g.sentence_index).eq('explanation_lang', lang).maybeSingle()
    if (exists.data) { skipped++; continue }
    const { error } = await sb.from('grammar_points').insert({
      text_id: id,
      sentence_index: g.sentence_index,
      language: base.data.language,
      title: tr.title,
      body: tr.body,
      quiz_question: tr.quiz_question,
      quiz_options: tr.quiz_options,
      quiz_correct_index: base.data.quiz_correct_index,
      explanation_lang: lang,
    })
    if (error) throw error
    added++
  }
}

for (const q of data.questions) {
  const id = textId.get(q.text_title)
  if (!id) { missing++; continue }
  const base = await sb.from('comprehension_questions').select('correct_index').eq('text_id', id).eq('position', q.position).eq('explanation_lang', 'es').maybeSingle()
  if (!base.data) { missing++; continue }
  for (const [lang, tr] of Object.entries(q.translations)) {
    const exists = await sb.from('comprehension_questions').select('id').eq('text_id', id).eq('position', q.position).eq('explanation_lang', lang).maybeSingle()
    if (exists.data) { skipped++; continue }
    const { error } = await sb.from('comprehension_questions').insert({
      text_id: id,
      position: q.position,
      question: tr.question,
      options: tr.options,
      correct_index: base.data.correct_index,
      explanation_lang: lang,
    })
    if (error) throw error
    added++
  }
}

console.log(`Listo: ${added} filas nuevas, ${skipped} ya existían, ${missing} sin texto/fila base.`)
