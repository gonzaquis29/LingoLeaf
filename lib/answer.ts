import { plainPinyin } from '@/lib/dictionary/pinyin'

export type Verdict = 'right' | 'accent' | 'wrong'

const norm = (s: string) => s.trim().toLowerCase().replace(/’/g, "'").normalize('NFC')
const noAccents = (s: string) => norm(s).normalize('NFD').replace(/\p{M}/gu, '')

// En chino se acepta el carácter o su pinyin (con o sin tonos).
export function checkAnswer(input: string, word: string, pinyin?: string): Verdict {
  if (!input.trim()) return 'wrong'
  if (norm(input) === norm(word)) return 'right'
  if (pinyin) return pinyin.split(' / ').some((p) => plainPinyin(p) === plainPinyin(input)) ? 'right' : 'wrong'
  return noAccents(input) === noAccents(word) ? 'accent' : 'wrong'
}
