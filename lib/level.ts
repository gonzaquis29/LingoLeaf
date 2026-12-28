import { tokenizeText } from './tokenize.ts'
import type { Language, Level } from '@/types'

const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1']

// Estimación orientativa. Parte del largo de las frases y lo limita por lo difíciles que son las
// palabras (su largo; en chino, lo poco repetido): una frase larga y sencilla no es un texto C1.
export function detectLevel(content: string, language: Language): Level {
  const { sentences, tokens } = tokenizeText(content, language)
  if (!sentences.length) return 'A1'
  const words = tokens.filter((t) => t.isWordLike).map((t) => t.text.replace(/^.*['’]/, ''))
  const units = language === 'zh' ? content.replace(/[^\p{L}]/gu, '').length : words.length
  const average = units / sentences.length
  const limits = language === 'zh' ? [13, 18, 21] : [9, 12.5, 16.5, 22]
  const i = limits.findIndex((limit) => average < limit)
  const byLength = i === -1 ? limits.length : i
  if (language === 'zh' || !words.length) return LEVELS[byLength]
  // Parte de palabras largas (el alemán las tiene más largas de por sí).
  const long = words.filter((w) => w.length >= (language === 'de' ? 11 : 9)).length / words.length
  const cap = [0.04, 0.08, 0.12, 0.17].findIndex((limit) => long < limit)
  return LEVELS[Math.min(byLength, cap === -1 ? 4 : cap)]
}
