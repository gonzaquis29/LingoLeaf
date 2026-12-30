import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { existsSync } from 'node:fs'
import { currentStreak, dayIn, shiftDay, startOfDay } from '../lib/streak.ts'
import { doneIds, mergeProgress } from '../lib/merge.ts'
import { frenchArticle } from '../lib/article.ts'

// Los archivos de lib se importan entre sí con «@/».
registerHooks({
  resolve(name, context, next) {
    if (!name.startsWith('@/')) return next(name, context)
    const base = new URL(`../${name.slice(2)}`, import.meta.url)
    const file = ['.ts', '.tsx', '/index.ts'].map((end) => new URL(base.href + end)).find((url) => existsSync(url))
    return next((file ?? base).href, context)
  },
  load: (url, context, next) => next(url, url.endsWith('.json') ? { ...context, importAttributes: { type: 'json' } } : context),
})
const { checkAnswer } = await import('../lib/answer.ts')
const { nextRule } = await import('../lib/rules.ts')
const { startedOn } = await import('../lib/limits.ts')
const { lessonRounds } = await import('../lib/practice.ts')
const { lessonsOf } = await import('../lib/course.ts')

test('el día se cuenta en la zona de la persona', () => {
  const late = new Date('2026-12-30T03:30:00Z')
  assert.equal(dayIn('America/Lima', late), '2026-12-29')
  assert.equal(dayIn('Europe/Paris', late), '2026-12-30')
  assert.equal(startOfDay('America/Lima', '2026-12-29'), '2026-12-29T05:00:00.000Z')
  assert.equal(shiftDay('2026-03-01', -1), '2026-02-28')
})

test('la racha se corta si pasó un día entero', () => {
  assert.equal(currentStreak({ streak_days: 4, last_active_date: '2026-12-28' }, '2026-12-29'), 4)
  assert.equal(currentStreak({ streak_days: 4, last_active_date: '2026-12-27' }, '2026-12-29'), 0)
})

test('dos aparatos: las lecciones se juntan y lo desmarcado después gana', () => {
  const merged = mergeProgress('lf-course-done', { value: 'fr-1@10,fr-2@20', at: 20 }, { value: '-fr-2@30,fr-3@5', at: 30 })
  assert.deepEqual(doneIds(merged).sort(), ['fr-1', 'fr-3'])
  assert.equal(mergeProgress('lf-step-fr-1', { value: '2', at: 9 }, { value: '4', at: 1 }), '4')
})

test('respuestas: con o sin artículo, y aviso si falta un acento', () => {
  assert.equal(checkAnswer('la maison', 'maison'), 'right')
  assert.equal(checkAnswer('maison', 'maison'), 'right')
  assert.equal(checkAnswer('ecole', 'école'), 'accent')
  assert.equal(checkAnswer('chat', 'chien'), 'wrong')
  assert.equal(checkAnswer('ni hao', '你好', { pinyin: 'nǐ hǎo' }), 'right')
})

test('respuestas: el género y el tono cuentan; la puntuación no', () => {
  assert.equal(checkAnswer('la nom', 'nom', { gender: 'm' }), 'article')
  assert.equal(checkAnswer('un maison', 'maison', { gender: 'f' }), 'article')
  assert.equal(checkAnswer("l'école", 'école', { gender: 'f' }), 'right')
  assert.equal(checkAnswer('la nom', 'le nom', { gender: 'm' }), 'article')
  assert.equal(checkAnswer('Bonjour !', 'bonjour'), 'right')
  assert.equal(checkAnswer('ní hǎo', '你好', { pinyin: 'nǐ hǎo' }), 'tone')
  assert.equal(checkAnswer('ni3 hao3', '你好', { pinyin: 'nǐ hǎo' }), 'right')
})

test('la gramática vuelve cada vez más tarde, y al fallar vuelve mañana', () => {
  const one = nextRule(undefined, true, '2026-12-30')
  assert.equal(one.due, '2027-01-02')
  assert.equal(nextRule(one, true, '2027-01-02').due, '2027-01-09')
  assert.equal(nextRule(one, false, '2027-01-02').due, '2027-01-03')
  const joined = JSON.parse(mergeProgress('lf-rules-fr', { value: JSON.stringify({ a: { ...one, at: 1 } }), at: 9 }, { value: JSON.stringify({ a: { ...one, n: 5, at: 2 }, b: one }), at: 1 }))
  assert.equal(joined.a.n, 5)
  assert.ok(joined.b)
})

test('las tandas de una lección cambian y traen algo de lecciones anteriores', () => {
  const unit = lessonsOf('fr')[5]
  const rounds = lessonRounds(unit)
  const keys = rounds.map((r) => r.map((i) => i.key))
  assert.ok(keys[0].filter((k) => keys[1].includes(k)).length < keys[0].length / 2, 'repite demasiado')
  for (const r of rounds) {
    assert.equal(new Set(r.map((i) => i.key)).size, r.length)
    assert.ok(r.filter((i) => i.old).length >= 2)
    assert.ok(r.some((i) => i.typed) && r.some((i) => i.say && !i.shown))
  }
})

test('el cupo de palabras nuevas lo gastan solo las nuevas', () => {
  assert.equal(startedOn('2026-12-30:6', '2026-12-30'), 6)
  assert.equal(startedOn('2026-12-29:6', '2026-12-30'), 0)
})

test('artículos franceses', () => {
  assert.equal(frenchArticle('maison', 'f').text, 'la ')
  assert.equal(frenchArticle('école', 'f').text, "l'")
  assert.equal(frenchArticle('haricot', 'm').text, 'le ')
})
