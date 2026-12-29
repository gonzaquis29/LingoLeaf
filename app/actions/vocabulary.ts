'use server'

import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import type { Language, WordStatus } from '@/types'

// Guardar palabras y calificar repasos pasa por la cola (lib/outbox.ts). Aquí queda lo que necesita respuesta.
// Se busca por palabra y no por id: así también sirve para una que se acaba de guardar.
async function mine() {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) throw new Error('sin sesión')
  return { supabase, userId }
}

export async function removeWord({ word, language }: { word: string; language: Language }): Promise<{ error?: boolean }> {
  const { supabase, userId } = await mine()
  const { error } = await supabase.from('vocabulary').delete().eq('user_id', userId).eq('language', language).eq('word', word)
  return error ? { error: true } : {}
}

export async function updateTranslation({ word, language, translation }: { word: string; language: Language; translation: string }): Promise<{ error?: boolean }> {
  const value = translation.trim().slice(0, 500)
  if (!value) return { error: true }
  const { supabase, userId } = await mine()
  const { data, error } = await supabase.from('vocabulary').update({ translation: value }).eq('user_id', userId).eq('language', language).eq('word', word).select('id')
  return error || !data.length ? { error: true } : {}
}

export async function exportWords(language: Language, status?: WordStatus) {
  const { supabase, userId } = await mine()
  const out: { word: string; translation: string; context?: string; language: Language; status: WordStatus; created_at: string }[] = []
  for (let from = 0; from < 20000; from += 1000) {
    let query = supabase.from('vocabulary').select('word, translation, context, language, status, created_at').eq('user_id', userId).eq('language', language)
    if (status) query = query.eq('status', status)
    const { data, error } = await query.order('created_at', { ascending: false }).order('id').range(from, from + 999)
    if (error) throw new Error(error.message)
    out.push(...(data as typeof out))
    if (data.length < 1000) break
  }
  return out
}
