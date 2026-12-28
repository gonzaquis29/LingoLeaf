import { tokenizeText } from '@/lib/tokenize'
import type { Language } from '@/types'

// Las palabras únicas de cada texto se calculan una vez, no en cada visita a la biblioteca.
const cache = new Map<string, { content: string; words: Set<string> }>()

export function textWords(id: string, content: string, language: Language): Set<string> {
  const hit = cache.get(id)
  if (hit && hit.content === content) return hit.words
  const words = new Set(tokenizeText(content, language).tokens.filter((t) => t.isWordLike).map((t) => t.text.toLowerCase()))
  if (cache.size > 500) cache.clear()
  cache.set(id, { content, words })
  return words
}
