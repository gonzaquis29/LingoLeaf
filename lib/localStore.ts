'use client'

import { useMemo, useSyncExternalStore } from 'react'

// Progreso del curso guardado en este navegador (errores, resultados, lecciones terminadas).
const listeners = new Set<() => void>()
const subscribe = (cb: () => void) => (listeners.add(cb), () => void listeners.delete(cb))

export function readStore<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '') as T
  } catch {
    return fallback
  }
}

export function writeStore(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
  listeners.forEach((cb) => cb())
}

export function useStore<T>(key: string, fallback: T): T {
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(key) ?? '', () => '')
  return useMemo(() => {
    try {
      return raw ? (JSON.parse(raw) as T) : fallback
    } catch {
      return fallback
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw])
}

export interface Mistake {
  key: string
  language: string
  question: string
  options: string[]
  correct_index: number
  audio?: string
  credit?: string
  streak: number
}

const MISTAKES = 'lf-mistakes'

// Un fallo entra a la lista; sale cuando se acierta dos veces seguidas.
export function recordAnswer(item: Omit<Mistake, 'streak'>, right: boolean) {
  const all = readStore<Mistake[]>(MISTAKES, [])
  const found = all.find((m) => m.key === item.key)
  const rest = all.filter((m) => m.key !== item.key)
  if (!right) rest.push({ ...item, streak: 0 })
  else if (found && found.streak < 1) rest.push({ ...found, streak: found.streak + 1 })
  writeStore(MISTAKES, rest)
}

export const useMistakes = () => useStore<Mistake[]>(MISTAKES, [])
