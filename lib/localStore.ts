'use client'

import { useMemo, useSyncExternalStore } from 'react'
import { enqueue } from '@/lib/outbox'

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

// Cuándo cambió cada dato aquí: al juntar dos aparatos gana lo más reciente (lib/merge.ts).
const TIMES = 'lf-times'
export const timeOf = (key: string) => readStore<Record<string, number>>(TIMES, {})[key] ?? 0

export function writeRaw(key: string, raw: string, sync = true, at = Date.now()) {
  try {
    localStorage.setItem(key, raw)
    localStorage.setItem(TIMES, JSON.stringify({ ...readStore<Record<string, number>>(TIMES, {}), [key]: at }))
  } catch {
    // almacenamiento lleno o bloqueado: igual se envía a la cuenta
  }
  listeners.forEach((cb) => cb())
  if (sync) void enqueue({ type: 'progress', key, value: raw })
}

export const writeStore = (key: string, value: unknown) => writeRaw(key, JSON.stringify(value))

export function useRaw(key: string): string {
  return useSyncExternalStore(subscribe, () => localStorage.getItem(key) ?? '', () => '')
}

export function useStore<T>(key: string, fallback: T): T {
  const raw = useRaw(key)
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
  say?: string
  streak: number
  at?: number
}
// Un error ya corregido deja solo su marca, para que otro aparato no lo reviva al juntar listas.
type Solved = { key: string; gone: true; at: number }

const MISTAKES = 'lf-mistakes'
const MONTH = 30 * 86400000

// Un fallo entra a la lista; sale cuando se acierta dos veces seguidas.
export function recordAnswer(answered: Omit<Mistake, 'streak' | 'at'>, right: boolean) {
  const { key, language, question, options, correct_index, audio, credit, say } = answered
  const item = { key, language, question, options, correct_index, audio, credit, say }
  const at = Date.now()
  const all = readStore<(Mistake | Solved)[]>(MISTAKES, [])
  const found = all.find((m) => m.key === item.key)
  const open = found && !('gone' in found) ? found : undefined
  if (right && !open) return
  const rest: (Mistake | Solved)[] = all.filter((m) => m.key !== item.key && !('gone' in m && at - m.at > MONTH))
  if (!right) rest.push({ ...item, streak: 0, at })
  else if (open && open.streak < 1) rest.push({ ...open, streak: open.streak + 1, at })
  else rest.push({ key: item.key, gone: true, at })
  writeStore(MISTAKES, rest.slice(-400))
}

const NONE: Mistake[] = []
export function useMistakes(): Mistake[] {
  const all = useStore<(Mistake | Solved)[]>(MISTAKES, NONE)
  return useMemo(() => all.filter((m): m is Mistake => !('gone' in m)), [all])
}
