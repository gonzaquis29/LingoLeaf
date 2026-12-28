import { after } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { pickTranslation, type MyMemoryResponse } from '@/lib/translatePick'
import { hasDictionary, lookup, lookupMany } from '@/lib/dictionary'
import type { Language } from '@/types'

const MYMEMORY_URL = 'https://api.mymemory.translated.net/get'

// Todo lo que ya está resuelto para las palabras de una lectura, en una sola consulta.
export async function knownTranslations(words: string[], sourceLang: Language, targetLang: Language): Promise<Record<string, { translation: string; pinyin?: string }>> {
  // Con diccionario local se resuelven todas; la que falta queda vacía y no se vuelve a pedir.
  if (hasDictionary(sourceLang, targetLang)) {
    const found = lookupMany(words, sourceLang, targetLang)
    return Object.fromEntries(words.map((w) => [w, found[w] ?? { translation: '' }]))
  }
  if (sourceLang === targetLang || !words.length) return {}
  const { data } = await createAdminClient()
    .from('translations_cache')
    .select('word, translation')
    .eq('source_lang', sourceLang)
    .eq('target_lang', targetLang)
    .in('word', words.slice(0, 500))
  return Object.fromEntries((data ?? []).map((row) => [row.word, { translation: row.translation }]))
}

// Caché-primero: MyMemory tiene cuota diaria chica compartida por IP, así que cada palabra
// se traduce una sola vez por par de idiomas y queda servida desde translations_cache después.
export async function translateWord(
  word: string,
  sourceLang: Language,
  targetLang: Language
): Promise<string> {
  // Francés y chino salen del diccionario local: determinista, sin red y sin IA. Si no está, no se
  // inventa nada; el usuario puede escribir su propio significado.
  if (hasDictionary(sourceLang, targetLang)) return lookup(word, sourceLang)?.translation ?? ''

  const supabase = createAdminClient()
  const key = word.toLowerCase()

  const { data: cached } = await supabase
    .from('translations_cache')
    .select('translation')
    .eq('word', key)
    .eq('source_lang', sourceLang)
    .eq('target_lang', targetLang)
    .maybeSingle()

  if (cached) return cached.translation

  const res = await fetch(
    `${MYMEMORY_URL}?q=${encodeURIComponent(word)}&langpair=${sourceLang}|${targetLang}`
  )
  const data: MyMemoryResponse = await res.json()
  // Con la cuota diaria agotada MyMemory responde un aviso en texto: no es una traducción.
  if (!res.ok || Number(data.responseStatus ?? 200) !== 200) throw new Error('MyMemory no disponible')
  const translation = pickTranslation(data, word, targetLang)

  if (translation) {
    // La escritura al caché no bloquea la respuesta: el usuario ya tiene su traducción.
    after(async () => {
      await supabase
        .from('translations_cache')
        .upsert(
          { word: key, source_lang: sourceLang, target_lang: targetLang, translation },
          { onConflict: 'word,source_lang,target_lang' }
        )
    })
  }

  return translation
}
