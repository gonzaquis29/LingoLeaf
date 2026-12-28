import { hasDictionary, lookup, lookupMany } from '@/lib/dictionary'
import type { Language } from '@/types'

// Significados solo desde los diccionarios locales: sin servicios externos, sin IA y sin claves.
// Si un par de idiomas no tiene diccionario o la palabra no está, queda vacío y el usuario puede
// escribir su propio significado.
export async function knownTranslations(words: string[], sourceLang: Language, targetLang: Language): Promise<Record<string, { translation: string; pinyin?: string }>> {
  if (!hasDictionary(sourceLang, targetLang)) return {}
  const found = await lookupMany(words, sourceLang, targetLang)
  return Object.fromEntries(words.map((w) => [w, found[w] ?? { translation: '' }]))
}

export async function translateWord(word: string, sourceLang: Language, targetLang: Language): Promise<string> {
  if (!hasDictionary(sourceLang, targetLang)) return ''
  return (await lookup(word, sourceLang))?.translation ?? ''
}
