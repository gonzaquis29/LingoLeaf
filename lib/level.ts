import { tokenizeText } from './tokenize.ts'
import type { Language, Level } from '@/types'

// Estimación por el largo de las frases (en palabras; en chino, en caracteres), ajustada con las
// lecturas del catálogo. Es orientativa: no mide vocabulario.
export function detectLevel(content: string, language: Language): Level {
  const { sentences, tokens } = tokenizeText(content, language)
  if (!sentences.length) return 'A1'
  const units = language === 'zh' ? content.replace(/[^\p{L}]/gu, '').length : tokens.filter((t) => t.isWordLike).length
  const average = units / sentences.length
  const limits = language === 'zh' ? [13, 18, 21] : [9, 12.5, 16.5, 22]
  const levels: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1']
  const i = limits.findIndex((limit) => average < limit)
  return levels[i === -1 ? limits.length : i]
}
