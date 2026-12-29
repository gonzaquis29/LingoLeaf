'use client'

import { useEffect, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { useFormActionState } from '@/lib/useFormActionState'
import { FormError } from '@/components/Shared/Field'
import type { FormState } from '@/app/actions/profile'

export function SettingsForm({ action, cta, danger, children }: { action: (prev: FormState, form: FormData) => Promise<FormState>; cta: string; danger?: boolean; children: ReactNode }) {
  const [state, onSubmit, pending] = useFormActionState(action)
  const router = useRouter()
  useEffect(() => { if (state && 'ok' in state) router.refresh() }, [state, router])
  return (
    <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-4">
      {children}
      <FormError>{state && 'error' in state && state.error}</FormError>
      {state && 'ok' in state && <p role="status" className="text-sm font-bold" style={{ color: 'var(--accent)' }}>{state.ok}</p>}
      <button type="submit" disabled={pending} className="lf-btn self-start" style={danger ? { background: 'var(--danger)', borderColor: 'var(--danger)' } : undefined}>{pending ? 'Un momento…' : cta}</button>
    </form>
  )
}
