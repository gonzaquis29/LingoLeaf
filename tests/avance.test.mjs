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
})
const { checkAnswer } = await import('../lib/answer.ts')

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
  assert.equal(checkAnswer('ni hao', '你好', 'nǐ hǎo'), 'right')
})

test('artículos franceses', () => {
  assert.equal(frenchArticle('maison', 'f').text, 'la ')
  assert.equal(frenchArticle('école', 'f').text, "l'")
  assert.equal(frenchArticle('haricot', 'm').text, 'le ')
})
