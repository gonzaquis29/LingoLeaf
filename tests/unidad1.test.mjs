import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// La vara de calidad de una unidad. Las que se escriban después tienen que pasar las mismas pruebas.
const json = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const course = json('../content/course/course.json')
const lemmas = json('../data/dict/fr-lemmas.json')
const UNIT = ['fr-0', 'fr-1', 'fr-2', 'fr-19', 'fr-3', 'fr-4'].map((id) => course.find((u) => u.id === id))
const EXAM = course.find((u) => u.after === 'fr-4')

const clean = (t) => t.toLowerCase().replace(/’/g, "'").replace(/\b(l|d|j|m|t|s|c|qu|n)'/g, "$1' ")
const words = (t) => clean(t).match(/[a-zà-ÿœ]+(?:-[a-zà-ÿœ]+)*'?/g) ?? []
const forms = (w) => new Set([w, ...[lemmas[w] ?? []].flat()])
const meets = (a, b) => [...a].some((x) => b.has(x))
const said = (u) => u.sections.map((s) => `${s.lines.map((l) => l[1]).join(' ')} ${s.text}`).join(' ')
// Una expresión («ça va», «je parle») cuenta por sus palabras: «tu parles» también la repasa.
const LIGHT = new Set("je j' tu il elle le la l' de d' à au ce c' s' m' plaît".split(' '))
const appears = (word, text) => {
  const key = words(word).filter((w) => !LIGHT.has(w))
  const inText = words(text).map(forms)
  return (key.length ? key : words(word)).every((w) => inText.some((f) => meets(forms(w), f)))
}

test('como máximo 12 palabras nuevas, y todas salen en los textos de su lección', () => {
  for (const u of UNIT) {
    assert.ok(u.words.length <= 12, `${u.id}: ${u.words.length}`)
    for (const [word] of u.words) assert.ok(appears(word, said(u)), `${u.id}: «${word}» no sale en sus textos`)
  }
})

test('ninguna palabra se enseña dos veces dentro de la unidad', () => {
  const list = UNIT.flatMap((u) => u.words.map((w) => w[0]))
  assert.equal(new Set(list).size, list.length)
})

test('lo enseñado vuelve: cada palabra sale en otra lección de la unidad o en el examen', () => {
  const missing = []
  UNIT.forEach((u, n) => {
    const later = [...UNIT.slice(n + 1), EXAM].map(said).join(' ')
    for (const [word] of u.words) if (!appears(word, later)) missing.push(`${u.id} ${word}`)
  })
  assert.deepEqual(missing, [])
})

test('se entiende: al menos el 90 % de cada lección ya se enseñó', () => {
  const known = new Set("un une le la l' les des de d' du à au je j' tu il elle elles ils on se s' m' t' c' ce qu' que est-ce vous nous ne pas mais".split(' '))
  const names = new Set(UNIT.concat(EXAM).flatMap((u) => u.sections.flatMap((s) => [...(`${s.lines.map((l) => l[1]).join(' ')} ${s.text}`.matchAll(/(?<![.!?:]\s|^|\n)[A-ZÉ][\p{L}-]+/gu))].map((m) => m[0].toLowerCase()))))
  for (const u of [...UNIT, EXAM]) {
    for (const t of [...u.words.map((w) => w[0]), ...u.grammar.flatMap((g) => [...g.examples.map((e) => e[0]), ...g.body.matchAll(/«([^»]+)»/g)].map(String))]) for (const w of words(t)) forms(w).forEach((f) => known.add(f))
    for (const w of words(u.grammar.map((g) => g.body).join(' '))) known.add(w)
    const text = words(said(u)).filter((w) => !names.has(w))
    const strange = text.filter((w) => !meets(forms(w), known))
    assert.ok(strange.length / text.length <= 0.1, `${u.id}: ${strange.length}/${text.length} ${[...new Set(strange)]}`)
  }
})

test('hay con qué practicar: metas, preguntas de comprensión, escucha, escritura y cuatro preguntas por regla', () => {
  for (const u of UNIT) {
    assert.ok(u.can?.length >= 3, u.id)
    assert.ok(u.writing, u.id)
    for (const kind of ['dialogue', 'reading', 'listening']) assert.ok(u.sections.some((s) => s.kind === kind), `${u.id} ${kind}`)
    for (const s of u.sections) assert.ok(s.questions.length >= 2, `${u.id} ${s.title}`)
    for (const g of u.grammar) assert.ok(g.questions.length >= 4, `${u.id} ${g.title}`)
  }
})
