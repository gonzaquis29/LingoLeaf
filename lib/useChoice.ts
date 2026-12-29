'use client'

import { useSyncExternalStore } from 'react'

// Preferencia pequeña que se recuerda solo en este navegador (no es progreso: no viaja a la cuenta).
const listeners = new Set<() => void>()
const subscribe = (cb: () => void) => (listeners.add(cb), () => void listeners.delete(cb))

export function useChoice<T extends string>(key: string, options: readonly T[], fallback: T) {
  const value = useSyncExternalStore(
    subscribe,
    () => options.find((o) => o === localStorage.getItem(key)) ?? fallback,
    () => fallback
  )
  return [value, (next: T) => {
    localStorage.setItem(key, next)
    listeners.forEach((cb) => cb())
  }] as const
}
