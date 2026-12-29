import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { updatePassword } from '@/app/actions/auth'
import { AuthCard } from '@/components/Auth/AuthCard'
import { AuthForm } from '@/components/Auth/AuthForm'
import { Field } from '@/components/Shared/Field'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'

export const metadata: Metadata = { title: 'Contraseña nueva' }

// Solo se llega con la sesión que abre el enlace del correo.
export default async function ResetPage() {
  if (!(await getUserId(await createClient()))) redirect('/forgot')
  return (
    <AuthCard>
      <AuthForm action={updatePassword} title="Elige una contraseña nueva" cta="Guardar" busy="Guardando…">
        <Field name="password" label="Contraseña nueva" type="password" required minLength={8} autoComplete="new-password" hint="Al menos 8 caracteres." />
        <Field name="confirmPassword" label="Repítela" type="password" required minLength={8} autoComplete="new-password" />
      </AuthForm>
    </AuthCard>
  )
}
