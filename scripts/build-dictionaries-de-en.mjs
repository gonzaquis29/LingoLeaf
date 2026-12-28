// Alemán e inglés → español, mismo formato que fr-es. Uso:
//   node scripts/build-dictionaries-de-en.mjs <de|en> <diccionario.tei> <lemmatization.txt>
import { readFileSync, writeFileSync } from 'node:fs'

const [lang, teiPath, lemmaPath] = process.argv.slice(2)
if (!['de', 'en'].includes(lang) || !teiPath || !lemmaPath) {
  console.error('Uso: node scripts/build-dictionaries-de-en.mjs <de|en> <tei> <lemmatization.txt>')
  process.exit(1)
}
const unescape = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').trim()

const dict = Object.create(null)
for (const [, entry] of readFileSync(teiPath, 'utf8').matchAll(/<entry[^>]*>([\s\S]*?)<\/entry>/g)) {
  const orth = entry.match(/<orth>([^<]*)<\/orth>/)?.[1]
  if (!orth) continue
  const quotes = [...new Set([...entry.matchAll(/<quote>([^<]*)<\/quote>/g)].map((m) => unescape(m[1])))].slice(0, 4)
  if (!quotes.length) continue
  const key = unescape(orth).toLowerCase().replace(/’/g, "'")
  const pos = entry.match(/<pos>([^<]*)<\/pos>/)?.[1] ?? ''
  const gen = entry.match(/<gen>([^<]*)<\/gen>/)?.[1] ?? ''
  ;(dict[key] ??= []).push([pos, gen, quotes])
}
writeFileSync(`data/dict/${lang}-es.json`, JSON.stringify(dict))

const lemmas = Object.create(null)
for (const line of readFileSync(lemmaPath, 'utf8').replace(/^\uFEFF/, '').split('\n')) {
  const [lemma, form] = line.trim().toLowerCase().split('\t')
  if (!lemma || !form || lemma === form) continue
  ;(lemmas[form] ??= []).includes(lemma) || lemmas[form].push(lemma)
}
writeFileSync(`data/dict/${lang}-lemmas.json`, JSON.stringify(lemmas))
console.log(lang, 'entradas', Object.keys(dict).length, 'formas', Object.keys(lemmas).length)
