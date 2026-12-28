'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { headers } from 'next/headers'
import type { DictKey, ErrorKey } from '@/lib/i18n/dict'

// El error es una clave del diccionario: la acción corre en el servidor sin saber el idioma de la
// interfaz, así que el formulario (cliente) la traduce.
export type AuthActionState = { error: ErrorKey } | undefined
// Los formularios de correo también pueden devolver un aviso que no es un error.
export type MailActionState = { error: ErrorKey } | { notice: DictKey } | undefined

// AC US1.1: valida formato de email y longitud mínima antes de enviar.
export async function signUp(
  _prevState: MailActionState,
  formData: FormData
): Promise<MailActionState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  const confirmPassword = String(formData.get('confirmPassword') ?? '')

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'err_email_invalid' }
  }
  if (password.length < 8) {
    return { error: 'err_password_short' }
  }
  if (password !== confirmPassword) {
    return { error: 'err_password_mismatch' }
  }

  const supabase = await createClient()
  const origin = (await headers()).get('origin')
  const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback?next=/onboarding` } })

  // AC US1.1: si el email ya existe, error genérico — no confirma ni niega la cuenta.
  if (error) {
    return { error: 'err_signup_failed' }
  }

  // Si Supabase exige confirmar el correo no hay sesión todavía: hay que decirlo.
  if (!data.session) return { notice: 'auth_confirm_sent' }

  // El idioma de la interfaz se calcula en el layout raíz; sin esto sigue mostrando el idioma anterior
  // después de la redirección.
  revalidatePath('/', 'layout')
  redirect('/onboarding')
}

// AC US1.3: error genérico si las credenciales son inválidas, sin decir cuál campo falló.
export async function signIn(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) {
    return { error: 'err_fill_credentials' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return { error: error.code === 'email_not_confirmed' ? 'err_email_unconfirmed' : 'err_bad_credentials' }
  }

  // El idioma de la interfaz se calcula en el layout raíz; sin esto sigue mostrando el idioma anterior
  // después de la redirección.
  revalidatePath('/', 'layout')
  redirect('/library')
}

// La respuesta es la misma exista o no la cuenta, para no revelar correos registrados.
export async function requestPasswordReset(_prev: MailActionState, formData: FormData): Promise<MailActionState> {
  const email = String(formData.get('email') ?? '').trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'err_email_invalid' }
  const supabase = await createClient()
  const origin = (await headers()).get('origin')
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset` })
  return { notice: 'auth_reset_sent' }
}

export async function updatePassword(_prev: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const password = String(formData.get('password') ?? '')
  if (password.length < 8) return { error: 'err_password_short' }
  if (password !== String(formData.get('confirmPassword') ?? '')) return { error: 'err_password_mismatch' }
  const supabase = await createClient()
  const { error } = await supabase.auth.updateUser({ password })
  if (error) return { error: 'err_reset_failed' }
  revalidatePath('/', 'layout')
  redirect('/library')
}

// AC US1.4: accesible desde el menú de avatar en cualquier pantalla.
export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/login')
}
