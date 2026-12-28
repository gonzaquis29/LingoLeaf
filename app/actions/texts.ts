'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { tokenizeText } from '@/lib/tokenize'
import { detectLevel } from '@/lib/level'
import type { ErrorKey } from '@/lib/i18n/dict'
import type { Language, Level } from '@/types'

const MIN_WORDS = 15

export type AddTextState = { error: ErrorKey; vars?: Record<string, number> } | undefined

// AC US3.1 (pegar texto) y US3.2 (confirmar el preview extraído de una URL) comparten esta acción —
// ambas terminan guardando un texto propio con el mismo contrato.
export async function addText(_prev: AddTextState, formData: FormData): Promise<AddTextState> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const title = String(formData.get('title') ?? '').trim()
  const content = String(formData.get('content') ?? '').trim()
  const language = String(formData.get('language') ?? '') as Language
  const levelInput = String(formData.get('level') ?? 'auto')

  if (!title) return { error: 'err_title_required' }
  if (!language) return { error: 'err_language_required' }
  if (!content) return { error: 'err_content_empty' }

  const { tokens } = tokenizeText(content, language)
  const wordCount = tokens.filter((t) => t.isWordLike).length

  if (wordCount < MIN_WORDS) {
    return { error: 'err_min_words', vars: { min: MIN_WORDS, count: wordCount } }
  }

  const level = (levelInput === 'auto' ? detectLevel(content, language) : levelInput) as Level

  let coverUrl: string | undefined
  const cover = formData.get('cover')
  // Solo imágenes de hasta 2 MB (el almacén aplica el mismo límite con la migración).
  if (cover instanceof File && cover.size > 0 && cover.size <= 2 * 1024 * 1024 && /^image\/(png|jpeg|webp|gif)$/.test(cover.type)) {
    const path = `${user.id}/${crypto.randomUUID()}.${cover.type.split('/')[1]}`
    const { error: uploadError } = await supabase.storage.from('text-covers').upload(path, cover)
    if (!uploadError) {
      coverUrl = supabase.storage.from('text-covers').getPublicUrl(path).data.publicUrl
    }
  }

  const { error } = await supabase.from('texts').insert({
    title,
    content,
    language,
    level,
    source: 'user',
    word_count: wordCount,
    owner_id: user.id,
    is_public: false,
    source_type: 'user',
    cover_url: coverUrl,
  })

  if (error) return { error: 'err_text_save_failed' }
  redirect('/library')
}

// Solo borra textos propios; las palabras que guardaste desde él se quedan en tu repaso.
export async function deleteText(textId: string): Promise<{ ok: boolean }> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: own } = await supabase.from('texts').select('id').eq('id', textId).eq('owner_id', user.id).maybeSingle()
  if (!own) return { ok: false }
  await supabase.from('vocabulary').update({ text_id: null }).eq('user_id', user.id).eq('text_id', textId)
  const { data } = await supabase.from('texts').delete().eq('id', textId).eq('owner_id', user.id).select('id')
  revalidatePath('/library')
  return { ok: !!data?.length }
}
