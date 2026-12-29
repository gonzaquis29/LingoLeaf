import type { Metadata } from 'next'
import Link from 'next/link'
import { signIn } from '@/app/actions/auth'
import { AuthCard } from '@/components/Auth/AuthCard'
import { AuthForm } from '@/components/Auth/AuthForm'
import { Field } from '@/components/Shared/Field'

export const metadata: Metadata = { title: 'Iniciar sesión' }

export default function LoginPage() {
  return (
    <AuthCard>
      <AuthForm action={signIn} title="Inicia sesión" intro="Sigue donde lo dejaste." cta="Entrar" busy="Entrando…" footer={<>¿Todavía no tienes cuenta? <Link href="/register" className="font-bold underline" style={{ color: 'var(--accent)' }}>Crear cuenta</Link></>}>
        <Field name="email" label="Correo" type="email" required autoComplete="email" />
        <Field name="password" label="Contraseña" type="password" required autoComplete="current-password" />
        <Link href="/forgot" className="self-start text-sm underline">¿Olvidaste tu contraseña?</Link>
      </AuthForm>
    </AuthCard>
  )
}
