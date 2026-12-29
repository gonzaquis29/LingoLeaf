import { lessonsOf, type Question, type RealSentence, type Unit } from '@/lib/course'
import { withArticle } from '@/lib/article'
import { blank } from '@/lib/cloze'
import { shuffledOrder } from '@/lib/shuffle'
import type { Language } from '@/types'

export interface Item extends Question {
  key: string
  language: Language
  /** Grabación de una persona. */
  audio?: string
  credit?: string
  /** Texto que lee la voz del dispositivo. */
  say?: string
  /** Se muestra al fallar. */
  rule?: { title: string; example?: string }
}

const pick = <T,>(seed: string, list: T[], n = list.length) => shuffledOrder(seed, list.length).slice(0, n).map((i) => list[i])

// Tres distractores del mismo nivel y de largo parecido: la correcta no se nota por ser la más larga.
function distractors(seed: string, right: string, pool: string[]) {
  const others = [...new Set(pool)].filter((x) => x !== right)
  return pick(seed, others.sort((a, b) => Math.abs(a.length - right.length) - Math.abs(b.length - right.length)).slice(0, 9), 3)
}

export const grammarItems = (unit: Unit): Item[] =>
  unit.grammar.flatMap((g, n) => g.questions.map((q, i) => ({ ...q, key: `${unit.id}-g${n}-${i}`, language: unit.language, rule: { title: g.title, example: g.examples[0]?.join(' · ') } })))

const TONES: Record<string, string> = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' }
// Todas las formas de decir una sílaba con otro tono: mā, má, mǎ, mà.
export function toneVariants(pinyin: string): string[] {
  const at = [...pinyin].findIndex((c) => Object.values(TONES).some((marks) => marks.includes(c)))
  if (at < 0) return []
  const chars = [...pinyin]
  const marks = Object.values(TONES).find((m) => m.includes(chars[at]))!
  return [...marks].map((mark) => [...chars.slice(0, at), mark, ...chars.slice(at + 1)].join(''))
}

// Preguntas sacadas de las palabras de la lección: significado, palabra, hueco en su frase, artículo y tonos.
export function wordItems(unit: Unit, pinyin: Record<string, string | undefined> = {}): Item[] {
  const near = lessonsOf(unit.language).filter((u) => u.level === unit.level)
  const pool = near.flatMap((u) => u.words)
  const short = (meaning: string) => meaning.length <= 45
  const base = (kind: string, word: string) => ({ key: `${unit.id}-${kind}-${word}`, language: unit.language, correct_index: 0 })
  const zh = unit.language === 'zh'
  const cards = pick(`${unit.id}-cards`, unit.words.filter(([, m]) => short(m)))
  const rule = ([word, meaning]: string[]) => ({ title: `${word} = ${meaning}`, example: unit.context[word] })
  // Dos palabras pueden significar lo mismo: ninguna otra respuesta correcta entre las opciones.
  const meanings = pool.map((w) => w[1]).filter(short)
  const same = (m: string) => new Set(m.split(/[;,]\s*/))
  const clash = (a: string, b: string) => [...same(a)].some((x) => same(b).has(x))

  const toMeaning = cards.slice(0, 3).map((w) => ({ ...base('sig', w[0]), question: `¿Qué significa «${w[0]}»?`, options: [w[1], ...distractors(`${unit.id}${w[0]}`, w[1], meanings.filter((m) => !clash(m, w[1])))], rule: rule(w) }))
  const toWord = cards.slice(3, 5).map((w) => ({ ...base('pal', w[0]), question: `¿Cómo se dice «${w[1]}»?`, options: [w[0], ...distractors(`${unit.id}${w[1]}`, w[0], pool.filter((o) => !clash(o[1], w[1])).map((o) => o[0]))], rule: rule(w) }))
  const gaps = cards.slice(5)
    .flatMap((w) => {
      const gap = unit.context[w[0]] && blank(unit.context[w[0]], w[0])
      return gap && gap.length < 90 ? [{ ...base('hueco', w[0]), question: `Completa: ${gap} (${w[1]})`, options: [w[0], ...distractors(`${unit.id}h${w[0]}`, w[0], pool.filter((o) => !clash(o[1], w[1])).map((o) => o[0]))], rule: rule(w) }] : []
    })
    .slice(0, 4)
  const articles = pick(`${unit.id}-art`, unit.words.filter((w) => (w[2] === 'm' || w[2] === 'f') && !withArticle(w[0], w[2]).startsWith("l'")), 2)
    .map((w) => ({ ...base('art', w[0]), question: `¿Le o la? ___ ${w[0]} (${w[1]})`, options: w[2] === 'm' ? ['le', 'la'] : ['la', 'le'], rule: { title: withArticle(w[0], w[2]), example: unit.context[w[0]] } }))
  const tones = zh
    ? pick(`${unit.id}-tono`, unit.words.filter(([w]) => pinyin[w] && !pinyin[w]!.includes(' / ') && toneVariants(pinyin[w]!).length), 3).map(([w, meaning]) => {
        const right = pinyin[w]!
        return { ...base('tono', w), say: w, question: `¿Cómo se pronuncia ${w} (${meaning})?`, options: [right, ...toneVariants(right).filter((x) => x !== right)], rule: { title: `${w} se lee ${right}`, example: unit.context[w] } }
      })
    : []
  return [...toMeaning, ...toWord, ...gaps, ...articles, ...tones].filter((i) => i.options.length > 1)
}

// La práctica de una lección: gramática y palabras mezcladas, entre 12 y 15 preguntas.
export function lessonItems(unit: Unit, pinyin?: Record<string, string | undefined>): Item[] {
  const grammar = pick(`${unit.id}-gram`, grammarItems(unit), 8)
  const words = wordItems(unit, pinyin)
  return pick(`${unit.id}-mix`, [...grammar, ...pick(`${unit.id}-w`, words, 15 - grammar.length)])
}

// Oír una frase con la voz del dispositivo y elegir qué significa.
export function heardItems(units: Unit[], seed: string, count: number): Item[] {
  const lines = units.flatMap((u) => u.sections.flatMap((s) => s.lines)).filter((l) => l[2] && l[1].length > 6 && l[1].length < 80)
  return pick(seed, lines, count).map((l) => ({
    key: `oido-${seed}-${l[1].slice(0, 30)}`,
    language: units[0].language,
    say: l[1],
    question: '¿Qué significa lo que escuchas?',
    options: [l[2], ...distractors(`${seed}${l[1]}`, l[2], lines.map((x) => x[2]))],
    correct_index: 0,
  }))
}

// Oír una frase grabada por una persona y elegir qué significa.
export function listeningItems(language: Language, sentences: RealSentence[], seed: string, count: number): Item[] {
  const pool = lessonsOf(language).flatMap((u) => u.real ?? [])
  return pick(seed, sentences, count)
    .map((s) => ({
      key: `audio-${s.id}`,
      language,
      audio: s.audio,
      credit: `Voz: ${s.voice} (${s.license}). Texto: ${s.by}, Tatoeba (CC BY 2.0 FR).`,
      question: '¿Qué significa lo que escuchas?',
      options: [s.translation, ...distractors(`${seed}-${s.id}`, s.translation, pool.map((o) => o.translation))],
      correct_index: 0,
    }))
    .filter((item) => item.options.length > 2)
}
