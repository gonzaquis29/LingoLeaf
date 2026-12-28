import { COURSE, type Question, type RealSentence } from '@/lib/course'
import { shuffledOrder } from '@/lib/shuffle'
import type { Language } from '@/types'

export interface Item extends Question {
  key: string
  language: Language
  audio?: string
  credit?: string
}

// Preguntas de escucha generadas a partir de frases grabadas: se oye la frase y se elige qué significa.
export function listeningItems(language: Language, sentences: RealSentence[], seed: string, count: number): Item[] {
  const pool = COURSE.filter((u) => u.language === language).flatMap((u) => u.real ?? [])
  return shuffledOrder(seed, sentences.length)
    .slice(0, count)
    .map((i) => sentences[i])
    .map((s) => {
      const others = shuffledOrder(`${seed}-${s.id}`, pool.length)
        .map((i) => pool[i])
        .filter((o) => o.language === s.language && o.translation !== s.translation)
        .slice(0, 3)
        .map((o) => o.translation)
      return {
        key: `audio-${s.id}`,
        language,
        audio: s.audio,
        credit: `Voz: ${s.voice} (${s.license}) · Tatoeba`,
        question: '¿Qué significa lo que escuchas?',
        options: [s.translation, ...others],
        correct_index: 0,
      }
    })
    .filter((item) => item.options.length > 2)
}
