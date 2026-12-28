// Convierte los diccionarios abiertos a JSON compacto en data/dict. Uso:
//   node scripts/build-dictionaries.mjs <fra-spa.tei> <cedict.txt> [lemmatization-fr.txt]
// Fuentes y licencias: ver data/dict/LICENCIAS.md
import { readFileSync, writeFileSync } from 'node:fs'

const [teiPath, cedictPath, lemmaPath] = process.argv.slice(2)
if (!teiPath || !cedictPath) {
  console.error('Uso: node scripts/build-dictionaries.mjs <fra-spa.tei> <cedict.txt> [lemmatization-fr.txt]')
  process.exit(1)
}

const unescape = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').trim()

// Francés → español: { palabra: [[categoría, género, [traducciones]], …] }
const fr = {}
for (const [, entry] of readFileSync(teiPath, 'utf8').matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
  const orth = entry.match(/<orth>([^<]*)<\/orth>/)?.[1]
  if (!orth) continue
  const quotes = [...new Set([...entry.matchAll(/<quote>([^<]*)<\/quote>/g)].map((m) => unescape(m[1])))].slice(0, 4)
  if (!quotes.length) continue
  const key = unescape(orth).toLowerCase().replace(/’/g, "'")
  const pos = entry.match(/<pos>([^<]*)<\/pos>/)?.[1] ?? ''
  const gen = entry.match(/<gen>([^<]*)<\/gen>/)?.[1] ?? ''
  ;(fr[key] ??= []).push([pos, gen, quotes])
}
writeFileSync('data/dict/fr-es.json', JSON.stringify(fr))

// Chino → inglés (CC-CEDICT): { palabra: [[pinyin numerado, [definiciones]], …] }
const zh = {}
for (const line of readFileSync(cedictPath, 'utf8').split('\n')) {
  const m = line.match(/^(\S+) (\S+) \[([^\]]*)\] \/(.*)\/\s*$/)
  if (!m) continue
  const [, traditional, simplified, pinyin, defs] = m
  const entry = [pinyin, defs.split('/').slice(0, 4)]
  for (const key of new Set([simplified, traditional])) (zh[key] ??= []).push(entry)
}
writeFileSync('data/dict/zh-en.json', JSON.stringify(zh))

// Forma flexionada → lema (francés). Opcional.
if (lemmaPath) {
  const lemmas = {}
  for (const line of readFileSync(lemmaPath, 'utf8').split('\n')) {
    const [lemma, form] = line.trim().toLowerCase().split('\t')
    if (!lemma || !form || lemma === form) continue
    ;(lemmas[form] ??= []).includes(lemma) || lemmas[form].push(lemma)
  }
  writeFileSync('data/dict/fr-lemmas.json', JSON.stringify(lemmas))
}
console.log('fr', Object.keys(fr).length, 'zh', Object.keys(zh).length)
