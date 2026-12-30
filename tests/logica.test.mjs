import { test } from 'node:test'
import assert from 'node:assert/strict'
import { blank } from '../lib/cloze.ts'
import { youtubeId } from '../lib/youtubeId.ts'
import { toneMarks, plainPinyin } from '../lib/dictionary/pinyin.ts'
import { shuffledOrder } from '../lib/shuffle.ts'
import { tokenizeText } from '../lib/tokenize.ts'
import { DAILY_GOAL, limitNewCards, newPerDay } from '../lib/limits.ts'
import { isPrivateAddress, fetchPublicPage } from '../lib/safeFetch.ts'

test('el hueco oculta la palabra, también con acentos y en chino', () => {
  assert.equal(blank('Il a été malade.', 'été'), 'Il a ____ malade.')
  assert.equal(blank('我喜欢学习中文。', '学习'), '我喜欢____中文。')
  assert.equal(blank('Le chat.', 'cha'), null)
})

test('el francés separa las elisiones', () => {
  const words = tokenizeText("L'homme n'a rien.", 'fr').tokens.filter((t) => t.isWordLike).map((t) => t.text)
  assert.deepEqual(words, ["L'", 'homme', "n'", 'a', 'rien'])
})

test('pinyin con marcas de tono', () => {
  assert.equal(toneMarks('zhong1 guo2'), 'zhōng guó')
  assert.equal(plainPinyin('Zhōng guó'), 'zhongguo')
})

test('las opciones se mezclan: la correcta no queda siempre primera', () => {
  const first = new Set(Array.from({ length: 50 }, (_, i) => shuffledOrder(`id-${i}`, 3).indexOf(0)))
  assert.equal(first.size, 3)
})

test('límite diario: deja los repasos y recorta las nuevas', () => {
  const cards = [{ repetitions: 2 }, ...Array.from({ length: 30 }, () => ({ repetitions: 0 }))]
  assert.equal(limitNewCards(cards, 0).length, newPerDay(DAILY_GOAL) + 1)
  assert.equal(limitNewCards(cards, 100).length, 1)
})

test('solo enlaces de YouTube', () => {
  assert.equal(youtubeId('https://youtu.be/dQw4w9WgXcQ?t=3'), 'dQw4w9WgXcQ')
  assert.equal(youtubeId('https://evil.com/watch?v=dQw4w9WgXcQ'), null)
})

test('importar por URL no toca direcciones internas', async () => {
  for (const ip of ['127.0.0.1', '10.1.2.3', '192.168.0.1', '169.254.169.254', '::1', '::ffff:127.0.0.1', 'fd00::1']) assert.ok(isPrivateAddress(ip), ip)
  assert.ok(!isPrivateAddress('8.8.8.8'))
  for (const url of ['http://localhost:3000', 'http://127.0.0.1', 'http://[::1]/', 'file:///etc/passwd']) {
    await assert.rejects(fetchPublicPage(new URL(url)), url)
  }
})
