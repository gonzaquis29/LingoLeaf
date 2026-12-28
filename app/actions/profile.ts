'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import type { ErrorKey } from '@/lib/i18n/dict'
import type { Language } from '@/types'

// AC US7.3: cambiar idioma nativo o agregar/quitar idiomas aprendidos.
// `saved` permite mostrar la confirmación: el formulario ya no se vacía solo (ver useFormActionState).
export type ProfileActionState = { error: ErrorKey } | { saved: true } | undefined

export async function updateLanguages(_prev: ProfileActionState, formData: FormData): Promise<ProfileActionState> {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')

  const nativeLanguage = String(formData.get('native_language') ?? '') as Language
  const learningLanguages = formData.getAll('learning_languages').map(String) as Language[]

  if (!nativeLanguage) return { error: 'err_native_required' }
  if (learningLanguages.length === 0) return { error: 'err_learning_required' }

  const { data: profile } = await supabase.from('profiles').select('active_lang').eq('id', userId).single()
  const activeStillValid = profile?.active_lang && learningLanguages.includes(profile.active_lang)

  const { error } = await supabase
    .from('profiles')
    .update({
      native_language: nativeLanguage,
      learning_languages: learningLanguages,
      active_lang: activeStillValid ? profile.active_lang : learningLanguages[0],
    })
    .eq('id', userId)

  if (error) return { error: 'err_save_failed' }
  // Sin revalidatePath acá: dentro de useActionState dejaba la acción "pendiente" para siempre. El
  // formulario llama a router.refresh() al ver `saved`, que recarga también el idioma de la interfaz.
  return { saved: true }
}

// AC US1.7: cambiar el idioma activo desde cualquier pantalla. No redirige: el cliente (Header)
// decide si quedarse donde está o volver a Biblioteca (caso del Lector).
export async function setActiveLang(lang: Language) {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')

  await supabase.from('profiles').update({ active_lang: lang }).eq('id', userId)
  revalidatePath('/', 'layout')
}
