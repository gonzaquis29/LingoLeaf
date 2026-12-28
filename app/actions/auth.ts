'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import type { ErrorKey } from '@/lib/i18n/dict'

// El error es una clave del diccionario: la acción corre en el servidor sin saber el idioma de la
// interfaz, así que el formulario (cliente) la traduce.
export type AuthActionState = { error: ErrorKey } | undefined

// AC US1.1: valida formato de email y longitud mínima antes de enviar.
export async function signUp(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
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
  const { error } = await supabase.auth.signUp({ email, password })

  // AC US1.1: si el email ya existe, error genérico — no confirma ni niega la cuenta.
  if (error) {
    return { error: 'err_signup_failed' }
  }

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
    return { error: 'err_bad_credentials' }
  }

  // El idioma de la interfaz se calcula en el layout raíz; sin esto sigue mostrando el idioma anterior
  // después de la redirección.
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
