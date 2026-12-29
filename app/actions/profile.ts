'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { getUserId, getUserIdentity } from '@/lib/supabase/auth'
import { OFFERED } from '@/lib/languages'
import { missing } from '@/lib/courseProfile'
import type { Language } from '@/types'

export type FormState = { error: string } | { ok: string } | undefined

async function session() {
  const supabase = await createClient()
  const user = await getUserIdentity(supabase)
  if (!user) redirect('/login')
  return { supabase, user }
}

export async function updateLanguages(_prev: FormState, form: FormData): Promise<FormState> {
  const { supabase, user } = await session()
  const { data: profile } = await supabase.from('profiles').select('active_lang, learning_languages').eq('id', user.id).single()
  if (!profile) return { error: 'No se pudo leer tu cuenta. Inténtalo otra vez.' }
  const allowed = [...OFFERED, ...((profile.learning_languages ?? []) as Language[])]
  const chosen = form.getAll('learning_languages').map(String).filter((l): l is Language => allowed.includes(l as Language))
  if (!chosen.length) return { error: 'Elige al menos un idioma.' }
  const { error } = await supabase.from('profiles').update({ learning_languages: chosen, active_lang: chosen.includes(profile.active_lang) ? profile.active_lang : chosen[0] }).eq('id', user.id)
  return error ? { error: 'No se pudo guardar. Inténtalo otra vez.' } : { ok: 'Guardado.' }
}

// Cambiar el idioma activo desde cualquier pantalla. No redirige: lo decide la cabecera.
export async function setActiveLang(lang: Language) {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')
  await supabase.from('profiles').update({ active_lang: lang }).eq('id', userId)
  revalidatePath('/', 'layout')
}

// Quien deje la sesión abierta no debe perder la cuenta: los cambios delicados piden la contraseña.
const confirmed = async (supabase: Awaited<ReturnType<typeof createClient>>, email: string | null, password: string) =>
  !!email && !!password && !(await supabase.auth.signInWithPassword({ email, password })).error

export async function changeEmail(_prev: FormState, form: FormData): Promise<FormState> {
  const { supabase, user } = await session()
  const email = String(form.get('email') ?? '').trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Escribe un correo válido.' }
  if (!(await confirmed(supabase, user.email, String(form.get('password') ?? '')))) return { error: 'La contraseña actual no es correcta.' }
  const { error } = await supabase.auth.updateUser({ email })
  return error ? { error: 'No se pudo cambiar el correo. Puede que ya esté en uso.' } : { ok: 'Te enviamos un mensaje al correo nuevo. El cambio se hace cuando abras su enlace.' }
}

export async function changePassword(_prev: FormState, form: FormData): Promise<FormState> {
  const { supabase, user } = await session()
  const next = String(form.get('next') ?? '')
  if (next.length < 8) return { error: 'La contraseña nueva necesita al menos 8 caracteres.' }
  if (next !== String(form.get('repeat') ?? '')) return { error: 'Las contraseñas nuevas no coinciden.' }
  if (!(await confirmed(supabase, user.email, String(form.get('password') ?? '')))) return { error: 'La contraseña actual no es correcta.' }
  const { error } = await supabase.auth.updateUser({ password: next })
  return error ? { error: 'No se pudo cambiar. Prueba con una contraseña distinta a la actual.' } : { ok: 'Contraseña cambiada.' }
}

export async function deleteAccount(_prev: FormState, form: FormData): Promise<FormState> {
  const { supabase, user } = await session()
  if (String(form.get('confirm') ?? '').trim().toUpperCase() !== 'BORRAR') return { error: 'Escribe BORRAR para confirmar.' }
  if (!(await confirmed(supabase, user.email, String(form.get('password') ?? '')))) return { error: 'La contraseña no es correcta.' }
  // Los archivos no se borran con la cuenta: van primero.
  for (;;) {
    const { data: covers } = await supabase.storage.from('text-covers').list(user.id, { limit: 100 })
    if (!covers?.length) break
    const { data: removed } = await supabase.storage.from('text-covers').remove(covers.map((c) => `${user.id}/${c.name}`))
    if (!removed?.length) break
  }
  const { error } = await supabase.rpc('delete_my_account')
  if (error) return { error: missing(error) ? 'Esta función todavía no está activada en el servidor.' : 'No se pudo borrar la cuenta. Inténtalo otra vez.' }
  await supabase.auth.signOut({ scope: 'local' })
  revalidatePath('/', 'layout')
  redirect('/adios')
}
