import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { blank } from '../lib/cloze.ts'

const course = JSON.parse(readFileSync(new URL('../content/course/course.json', import.meta.url), 'utf8'))
const lessons = course.filter((u) => !u.minutes)

test('cada pregunta tiene una sola respuesta correcta entre opciones distintas', () => {
  for (const u of course)
    for (const q of [...u.sections, ...u.grammar].flatMap((x) => x.questions)) {
      assert.ok(q.options[q.correct_index], `${u.id}: ${q.question}`)
      assert.equal(new Set(q.options).size, q.options.length, `${u.id}: ${q.question}`)
    }
})

test('cada palabra tiene significado y una frase donde aparece', () => {
  for (const u of lessons)
    for (const [word, meaning] of u.words) {
      assert.ok(meaning, `${u.id} ${word}`)
      assert.ok(u.context[word] && blank(u.context[word], word), `${u.id} ${word}`)
    }
})

test('las voces grabadas permiten uso comercial', () => {
  for (const u of lessons) for (const s of u.real ?? []) assert.match(s.license, /^(CC0|CC BY|CC BY-SA)( |$)/)
})
