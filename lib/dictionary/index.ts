import 'server-only'
import { readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { toneMarks } from './pinyin'
import { irregularLemmas, guessLemmas } from './french'
import { FRENCH_COMMON, CHINESE_COMMON, GERMAN_COMMON, ENGLISH_COMMON } from './common'
import type { Language } from '@/types'

// Diccionarios locales y deterministas: sin red, sin IA, la misma respuesta siempre.
type FrEntry = [pos: string, gender: string, translations: string[]]
type ZhEntry = [pinyin: string, definitions: string[]]

export interface Gloss {
  translation: string
  pinyin?: string
  lemma?: string
}

const cache = new Map<string, unknown>()
function load<T>(file: string): T | undefined {
  if (!cache.has(file)) {
    const full = path.join(process.cwd(), 'data', 'dict', file)
    cache.set(file, existsSync(full) ? JSON.parse(readFileSync(full, 'utf8')) : undefined)
  }
  return cache.get(file) as T | undefined
}

export function hasDictionary(from: Language, to: Language): boolean {
  return ((from === 'fr' || from === 'de' || from === 'en') && to === 'es') || from === 'zh'
}

const shorten = (text: string) => (text.length > 140 ? `${text.slice(0, 139)}…` : text)

const POS: Record<string, string> = { n: 's.', v: 'v.', adj: 'adj.', adv: 'adv.', pron: 'pron.', prep: 'prep.', conj: 'conj.' }

function frEntryText(entries: FrEntry[]): string {
  return entries
    .slice(0, 3)
    .map(([pos, gender, words]) => {
      const tag = [POS[pos] ?? pos, gender === 'masc' ? 'm.' : gender === 'fem' ? 'f.' : ''].filter(Boolean).join(' ')
      return `${tag ? `(${tag}) ` : ''}${words.slice(0, 3).join(', ')}`
    })
    .join(' · ')
}

function lookupFrench(word: string): Gloss | null {
  const base = word.toLowerCase().replace(/’/g, "'")
  if (Object.hasOwn(FRENCH_COMMON, base)) return { translation: FRENCH_COMMON[base] }
  const dict = load<Record<string, FrEntry[]>>('fr-es.json')
  if (!dict) return null

  const fromList = load<Record<string, string[]>>('fr-lemmas.json')?.[base] ?? []
  const lemmas = [...new Set([...(irregularLemmas(base) ?? []), ...fromList])]
  if (!lemmas.length && !dict[base]) lemmas.push(...guessLemmas(base).filter((l) => dict[l]).slice(0, 1))

  const own = dict[base] ? [frEntryText(dict[base])] : []
  // Una forma puede ser a la vez palabra propia y flexión de otra (été = verano / participio de être):
  // se muestran las dos en vez de adivinar.
  const used = lemmas.filter((l) => l !== base && dict[l]).slice(0, 2)
  const inflected = used.map((lemma) => {
    const verbs = dict[lemma].filter(([pos]) => pos === 'v')
    return `← ${lemma}: ${frEntryText(verbs.length ? verbs : dict[lemma])}`
  })
  // En "suis" o "était" lo que se busca es el verbo: va primero.
  const parts = irregularLemmas(base) ? [...inflected, ...own] : [...own, ...inflected]
  return parts.length ? { translation: parts.join(' | '), lemma: used[0] } : null
}

// Alemán e inglés: la forma tal cual y su forma base. Los compuestos alemanes que no están se
// explican por sus dos partes.
function lookupGermanic(word: string, lang: 'de' | 'en'): Gloss | null {
  const base = word.toLowerCase().replace(/’/g, "'").replace(/'s$/, '')
  const common = lang === 'de' ? GERMAN_COMMON : ENGLISH_COMMON
  if (Object.hasOwn(common, base)) return { translation: common[base] }
  const dict = load<Record<string, FrEntry[]>>(`${lang}-es.json`)
  if (!dict) return null
  const has = (w: string) => Object.hasOwn(dict, w)
  const forms = load<Record<string, string[]>>(`${lang}-lemmas.json`)
  const lemmas = (forms && Object.hasOwn(forms, base) ? forms[base] : []).filter((l) => l !== base && has(l)).slice(0, 2)
  const own = has(base) ? [frEntryText(dict[base])] : []
  const parts = [...own, ...lemmas.map((l) => `← ${l}: ${frEntryText(dict[l])}`)]
  if (parts.length) return { translation: shorten(parts.join(' | ')), lemma: lemmas[0] }
  if (lang !== 'de') return null
  for (let cut = base.length - 3; cut >= 3; cut--) {
    const head = base.slice(cut)
    const first = [base.slice(0, cut), base.slice(0, cut).replace(/(s|n|en)$/, '')].find(has)
    if (first && has(head)) return { translation: shorten(`${first}: ${frEntryText(dict[first])} + ${head}: ${frEntryText(dict[head])}`) }
  }
  return null
}

function lookupChinese(word: string): Gloss | null {
  if (Object.hasOwn(CHINESE_COMMON, word)) {
    const [pinyin, translation] = CHINESE_COMMON[word]
    return { pinyin, translation }
  }
  const dict = load<Record<string, ZhEntry[]>>('zh-en.json')
  if (!dict) return null
  const format = (entries: ZhEntry[]) => {
    // Los apellidos y las "variantes de" van al final: casi nunca son lo que se está leyendo.
    const rank = ([py, defs]: ZhEntry) => (/^[A-Z]/.test(py) ? 2 : /variant of|^surname/.test(defs[0]) ? 1 : 0)
    const sorted = [...entries].sort((a, b) => rank(a) - rank(b)).slice(0, 3)
    return {
      pinyin: [...new Set(sorted.map(([py]) => toneMarks(py)))].join(' / '),
      translation: shorten(sorted.map(([, defs]) => defs.slice(0, 2).join('; ')).join(' · ')),
    }
  }
  if (dict[word]) return format(dict[word])

  // Palabra que no está entera: se explica carácter por carácter.
  const chars = [...word].filter((c) => dict[c]).map((c) => ({ c, ...format(dict[c].slice(0, 1)) }))
  if (!chars.length) return null
  return { pinyin: chars.map((c) => c.pinyin).join(' '), translation: chars.map((c) => `${c.c}: ${c.translation}`).join(' · ') }
}

export function lookup(word: string, from: Language): Gloss | null {
  if (from === 'fr') return lookupFrench(word)
  if (from === 'zh') return lookupChinese(word)
  if (from === 'de' || from === 'en') return lookupGermanic(word, from)
  return null
}

export function lookupMany(words: string[], from: Language, to: Language): Record<string, Gloss> {
  const out: Record<string, Gloss> = {}
  if (!hasDictionary(from, to)) return out
  for (const word of words) {
    const gloss = lookup(word, from)
    if (gloss) out[word.toLowerCase()] = gloss
  }
  return out
}
