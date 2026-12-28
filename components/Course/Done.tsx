'use client'

import { useSyncExternalStore } from 'react'
import { COLORS } from '@/lib/theme'

// Lecciones terminadas, guardadas en este navegador.
const KEY = 'lf-course-done'
const listeners = new Set<() => void>()
const subscribe = (cb: () => void) => (listeners.add(cb), () => void listeners.delete(cb))
export const useDone = () => useSyncExternalStore(subscribe, () => localStorage.getItem(KEY) ?? '', () => '').split(',')

export function DoneMark({ id }: { id: string }) {
  return useDone().includes(id) ? <span aria-label="terminada">✓ </span> : null
}

export function DoneButton({ id }: { id: string }) {
  const done = useDone()
  const isDone = done.includes(id)
  function toggle() {
    const next = isDone ? done.filter((x) => x !== id) : [...done, id]
    localStorage.setItem(KEY, next.filter(Boolean).join(','))
    listeners.forEach((cb) => cb())
  }
  return (
    <button type="button" onClick={toggle} className="rounded-full px-5 py-2.5 text-sm font-bold" style={{ background: isDone ? COLORS.stateKnownSoft : COLORS.mossSoft }}>
      {isDone ? '✓ Terminada' : 'Marcar como terminada'}
    </button>
  )
}
