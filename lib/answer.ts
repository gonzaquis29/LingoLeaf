import { plainPinyin } from '@/lib/dictionary/pinyin'

export type Verdict = 'right' | 'accent' | 'wrong'

const norm = (s: string) => s.trim().toLowerCase().replace(/’/g, "'").normalize('NFC')
const noAccents = (s: string) => norm(s).normalize('NFD').replace(/\p{M}/gu, '')

// El artículo se enseña con la palabra: escribirlo o no da igual.
const bare = (s: string) => norm(s).replace(/^(?:(?:le|la|les|un|une|des)\s+|l'\s*)(?=\p{L})/u, '')

// En chino se acepta el carácter o su pinyin (con o sin tonos).
export function checkAnswer(input: string, word: string, pinyin?: string): Verdict {
  if (!input.trim()) return 'wrong'
  if (norm(input) === norm(word) || (!pinyin && bare(input) === bare(word))) return 'right'
  if (pinyin) return pinyin.split(' / ').some((p) => plainPinyin(p) === plainPinyin(input)) ? 'right' : 'wrong'
  return noAccents(bare(input)) === noAccents(bare(word)) ? 'accent' : 'wrong'
}
