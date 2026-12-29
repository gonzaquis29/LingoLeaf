import 'server-only'
import { entries } from './store'
import { toneMarks } from './pinyin'
import { irregularLemmas, guessLemmas } from './french'
import { FRENCH_COMMON, CHINESE_COMMON, GERMAN_COMMON, ENGLISH_COMMON, COURSE_PINYIN } from './common'
import { COURSE } from '@/lib/course'
import type { Language } from '@/types'

// Lo que enseña el curso manda sobre el diccionario: así la misma palabra significa lo mismo en toda la app.
const COURSE_WORDS = new Map<string, string>()
for (const unit of COURSE)
  for (const [word, meaning] of unit.words) {
    const key = `${unit.language}:${word.toLowerCase()}`
    const known = COURSE_WORDS.get(key)
    if (!known) COURSE_WORDS.set(key, meaning)
    else if (!known.split('; ').includes(meaning)) COURSE_WORDS.set(key, `${known}; ${meaning}`)
  }
const taught = (language: Language, word: string) => COURSE_WORDS.get(`${language}:${word}`)

// Diccionarios locales y deterministas: sin red, sin IA, la misma respuesta siempre.
type FrEntry = [pos: string, gender: string, translations: string[]]
type ZhEntry = [pinyin: string, definitions: string[]]

export interface Gloss {
  translation: string
  pinyin?: string
  lemma?: string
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

async function lookupFrench(word: string): Promise<Gloss | null> {
  const base = word.toLowerCase().replace(/’/g, "'")
  const simple = (w: string) => (Object.hasOwn(FRENCH_COMMON, w) ? FRENCH_COMMON[w] : taught('fr', w))
  const direct = simple(base)
  if (direct) return { translation: direct }
  const forms = await entries<string[]>('fr-lemmas', [base])
  const fromList = forms && Object.hasOwn(forms, base) ? forms[base] : []
  const dict = await entries<FrEntry[]>('fr-es', [base, ...fromList, ...(irregularLemmas(base) ?? []), ...guessLemmas(base)])
  if (!dict) return null

  const lemmas = [...new Set([...(irregularLemmas(base) ?? []), ...fromList])]
  if (!lemmas.length && !dict[base]) lemmas.push(...guessLemmas(base).filter((l) => dict[l]).slice(0, 1))

  const own = dict[base] ? [frEntryText(dict[base])] : []
  // Una forma puede ser a la vez palabra propia y flexión de otra (été = verano / participio de être):
  // se muestran las dos en vez de adivinar.
  const candidates = lemmas.filter((l) => l !== base && (dict[l] || simple(l)))
  // Si alguna forma base es una palabra conocida del curso, basta con ella: las demás suelen ser rarezas.
  const known = candidates.filter((l) => simple(l))
  const used = (known.length ? known : candidates).slice(0, 2)
  if (known.length) return { translation: used.map((l) => `← ${l}: ${simple(l)}`).join(' | '), lemma: used[0] }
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
async function lookupGermanic(word: string, lang: 'de' | 'en'): Promise<Gloss | null> {
  const base = word.toLowerCase().replace(/’/g, "'").replace(/'s$/, '')
  const common = lang === 'de' ? GERMAN_COMMON : ENGLISH_COMMON
  const direct = Object.hasOwn(common, base) ? common[base] : taught(lang, base)
  if (direct) return { translation: direct }
  const forms = await entries<string[]>(`${lang}-lemmas`, [base])
  const candidates = [base, ...(forms && Object.hasOwn(forms, base) ? forms[base] : [])]
  // Partes posibles de un compuesto alemán que no esté entero en el diccionario.
  if (lang === 'de') {
    for (let cut = base.length - 3; cut >= 3; cut--) {
      const first = base.slice(0, cut)
      candidates.push(base.slice(cut), first, first.replace(/(s|n|en)$/, ''))
    }
  }
  const dict = await entries<FrEntry[]>(`${lang}-es`, candidates)
  if (!dict) return null
  const has = (w: string) => Object.hasOwn(dict, w)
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

async function lookupChinese(word: string): Promise<Gloss | null> {
  if (Object.hasOwn(CHINESE_COMMON, word)) {
    const [pinyin, translation] = CHINESE_COMMON[word]
    return { pinyin, translation }
  }
  const meaning = taught('zh', word)
  if (meaning && Object.hasOwn(COURSE_PINYIN, word)) return { pinyin: toneMarks(COURSE_PINYIN[word]), translation: meaning }
  const dict = await entries<ZhEntry[]>('zh-en', [word, ...word])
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
  if (dict[word]) return meaning ? { pinyin: format(dict[word]).pinyin, translation: meaning } : format(dict[word])

  // Palabra que no está entera: se explica carácter por carácter.
  const chars = [...word].filter((c) => dict[c]).map((c) => ({ c, ...format(dict[c].slice(0, 1)) }))
  if (!chars.length) return null
  return { pinyin: chars.map((c) => c.pinyin).join(' '), translation: meaning ?? chars.map((c) => `${c.c}: ${c.translation}`).join(' · ') }
}

export async function lookup(word: string, from: Language): Promise<Gloss | null> {
  if (from === 'fr') return lookupFrench(word)
  if (from === 'zh') return lookupChinese(word)
  if (from === 'de' || from === 'en') return lookupGermanic(word, from)
  return null
}

export async function lookupMany(words: string[], from: Language, to: Language): Promise<Record<string, Gloss>> {
  const out: Record<string, Gloss> = {}
  if (!hasDictionary(from, to)) return out
  await Promise.all(
    words.map(async (word) => {
      const gloss = await lookup(word, from)
      if (gloss) out[word.toLowerCase()] = gloss
    })
  )
  return out
}
