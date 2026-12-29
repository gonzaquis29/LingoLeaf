'use client'

import type { ReactNode } from 'react'
import { useFormActionState } from '@/lib/useFormActionState'
import { FormError } from '@/components/Shared/Field'
import { t } from '@/lib/i18n/t'
import type { MailActionState } from '@/app/actions/auth'

// Título, campos, avisos y botón: igual en entrar, crear cuenta, olvidé y contraseña nueva.
export function AuthForm({ action, title, intro, cta, busy, children, footer }: {
  action: (prev: MailActionState, form: FormData) => Promise<MailActionState>
  title: string
  intro?: string
  cta: string
  busy: string
  children: ReactNode
  footer?: ReactNode
}) {
  const [state, onSubmit, pending] = useFormActionState(action)
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-extrabold">{title}</h1>
        {intro && <p className="mt-1 text-base" style={{ color: 'var(--muted)' }}>{intro}</p>}
      </div>
      {children}
      {state && 'notice' in state && <p role="status" className="rounded-2xl p-4 text-base font-semibold" style={{ background: 'var(--ok-soft)' }}>{t(state.notice)}</p>}
      <FormError>{state && 'error' in state && t(state.error)}</FormError>
      <button type="submit" disabled={pending} className="lf-btn w-full">{pending ? busy : cta}</button>
      {footer && <div className="text-center text-sm" style={{ color: 'var(--muted)' }}>{footer}</div>}
    </form>
  )
}
