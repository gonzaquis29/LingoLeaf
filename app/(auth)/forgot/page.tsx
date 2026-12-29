import type { Metadata } from 'next'
import Link from 'next/link'
import { requestPasswordReset } from '@/app/actions/auth'
import { AuthCard } from '@/components/Auth/AuthCard'
import { AuthForm } from '@/components/Auth/AuthForm'
import { Field } from '@/components/Shared/Field'

export const metadata: Metadata = { title: 'Recuperar contraseña' }

export default function ForgotPage() {
  return (
    <AuthCard>
      <AuthForm action={requestPasswordReset} title="¿Olvidaste tu contraseña?" intro="Te enviamos un enlace para elegir otra." cta="Enviarme el enlace" busy="Enviando…" footer={<Link href="/login" className="underline">Volver a iniciar sesión</Link>}>
        <Field name="email" label="Correo" type="email" required autoComplete="email" />
      </AuthForm>
    </AuthCard>
  )
}
