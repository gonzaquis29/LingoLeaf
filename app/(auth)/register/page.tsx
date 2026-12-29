import type { Metadata } from 'next'
import Link from 'next/link'
import { signUp } from '@/app/actions/auth'
import { AuthCard } from '@/components/Auth/AuthCard'
import { AuthForm } from '@/components/Auth/AuthForm'
import { Field } from '@/components/Shared/Field'

export const metadata: Metadata = { title: 'Crear cuenta' }

export default function RegisterPage() {
  return (
    <AuthCard>
      <AuthForm action={signUp} title="Crea tu cuenta" intro="Francés, chino o inglés, explicados en español." cta="Crear cuenta" busy="Creando cuenta…" footer={<>¿Ya tienes cuenta? <Link href="/login" className="font-bold underline" style={{ color: 'var(--accent)' }}>Iniciar sesión</Link></>}>
        <Field name="email" label="Correo" type="email" required autoComplete="email" />
        <Field name="password" label="Contraseña" type="password" required minLength={8} autoComplete="new-password" hint="Al menos 8 caracteres." />
        <Field name="confirmPassword" label="Repite la contraseña" type="password" required minLength={8} autoComplete="new-password" />
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="terms" required className="mt-0.5 h-5 w-5 shrink-0" />
          <span>Tengo 18 años o más, o el permiso de mi madre, padre o tutor, y acepto los <Link href="/terminos" target="_blank" className="font-bold underline">términos</Link> y la <Link href="/privacidad" target="_blank" className="font-bold underline">política de privacidad</Link>.</span>
        </label>
      </AuthForm>
    </AuthCard>
  )
}
