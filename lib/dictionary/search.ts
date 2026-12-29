import 'server-only'
import { entries } from './store'
import { lookup } from './index'
import { toneMarks, plainPinyin } from './pinyin'
import { COURSE } from '@/lib/course'
import type { Language } from '@/types'

export interface Hit {
  word: string
  meaning: string
  pinyin?: string
}

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')

// Busca en los dos sentidos: la palabra del idioma que estudias, o su significado (y el pinyin en chino).
// Solo en tu computadora recorre el diccionario entero; en Cloudflare queda la búsqueda directa.
export async function search(query: string, from: Language): Promise<Hit[]> {
  const q = query.trim().slice(0, 40)
  if (!q) return []
  const hits: Hit[] = []
  const direct = await lookup(q, from)
  if (direct) hits.push({ word: from === 'zh' ? q : q.toLowerCase(), meaning: direct.translation, pinyin: direct.pinyin })
  // Del español a lo que enseña el curso, también en chino (cuyo diccionario grande está en inglés).
  const wanted = plain(q)
  for (const unit of COURSE)
    if (unit.language === from)
      for (const [word, meaning] of unit.words)
        if (hits.length < 8 && !hits.some((h) => h.word === word) && plain(meaning).split(/[^\p{L}]+/u).includes(wanted)) hits.push({ word, meaning, pinyin: (await lookup(word, from))?.pinyin })
  const name = from === 'zh' ? 'zh-en' : from === 'es' ? null : `${from}-es`
  if (!name) return hits
  const all = await entries<unknown[]>(name, [])
  if (!all) return hits
  const needle = plain(q)
  // Las palabras del curso van primero: son las más comunes.
  const common = new Set(COURSE.filter((u) => u.language === from).flatMap((u) => u.words.map(([w]) => w.toLowerCase())))
  const boost = (w: string) => (common.has(w) ? -1000 : 0)
  const found: (Hit & { rank: number })[] = []
  for (const word in all) {
    if (hits.some((h) => h.word === word)) continue
    if (from === 'zh') {
      for (const [py, defs] of all[word] as [string, string[]][]) {
        const sound = plainPinyin(toneMarks(py)) === plainPinyin(q)
        // «hello; hi» o «to feed (an animal)» también valen: se compara cada sentido sin paréntesis.
        const meaning = defs.some((d) => plain(d.replace(/\([^)]*\)/g, '')).split(/[;,]/).some((part) => part.trim() === needle || part.trim() === `to ${needle}`))
        if (sound || meaning) {
          found.push({ word, meaning: defs.slice(0, 3).join('; '), pinyin: toneMarks(py), rank: boost(word) + word.length * 10 + (/surname|variant|^used in/.test(defs[0]) ? 100 : 0) + (defs.length > 2 ? 0 : 5) })
          break
        }
      }
    } else {
      const meanings = (all[word] as [string, string, string[]][]).flatMap(([, , words]) => words)
      const at = meanings.findIndex((m) => plain(m) === needle)
      if (at >= 0) found.push({ word, meaning: meanings.slice(0, 4).join(', '), rank: boost(word) + at * 10 + word.length })
    }
  }
  return [...hits, ...found.sort((a, b) => a.rank - b.rank).slice(0, 20)]
}
