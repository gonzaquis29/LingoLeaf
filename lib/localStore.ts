'use client'

import { useMemo, useSyncExternalStore } from 'react'
import { enqueue } from '@/lib/outbox'
import { DAILY_GOAL } from '@/lib/limits'
import { nextRule, rulesKey, type Rules } from '@/lib/rules'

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

// El día de quien estudia, AAAA-MM-DD.
export const localDay = (at = new Date()) => at.toLocaleDateString('en-CA')

// El servidor necesita el ritmo elegido para repartir las tarjetas del día.
export function rememberGoal() {
  document.cookie = `lf-goal=${readStore('lf-goal', DAILY_GOAL)}; path=/; max-age=31536000; samesite=lax`
}

// Anota cómo salió un punto de gramática y cuándo vuelve. Al terminar una lección entran los suyos.
export function recordRule(language: string, id: string, right: boolean) {
  const all = readStore<Rules>(rulesKey(language), {})
  writeStore(rulesKey(language), { ...all, [id]: nextRule(all[id], right, localDay()) })
}
export function startRules(language: string, ids: string[]) {
  const all = readStore<Rules>(rulesKey(language), {})
  const fresh = ids.filter((id) => !all[id])
  if (fresh.length) writeStore(rulesKey(language), { ...all, ...Object.fromEntries(fresh.map((id) => [id, nextRule(undefined, false, localDay())])) })
}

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
  typed?: { answer: string; pinyin?: string; gender?: string }
  /** Último día en que se acertó. */
  day?: string
  streak: number
  at?: number
}
// Un error ya corregido deja solo su marca, para que otro aparato no lo reviva al juntar listas.
type Solved = { key: string; gone: true; at: number }

const MISTAKES = 'lf-mistakes'
const MONTH = 30 * 86400000

// Un fallo entra a la lista; sale cuando se acierta en dos días distintos. Repetirla en el momento no demuestra que se aprendió.
export function recordAnswer(answered: Omit<Mistake, 'streak' | 'at' | 'day'>, right: boolean) {
  const { key, language, question, options, correct_index, audio, credit, say, typed } = answered
  const item = { key, language, question, options, correct_index, audio, credit, say, typed }
  const at = Date.now()
  const all = readStore<(Mistake | Solved)[]>(MISTAKES, [])
  const found = all.find((m) => m.key === item.key)
  const open = found && !('gone' in found) ? found : undefined
  const today = localDay()
  if (right && (!open || open.day === today)) return
  const rest: (Mistake | Solved)[] = all.filter((m) => m.key !== item.key && !('gone' in m && at - m.at > MONTH))
  if (!right) rest.push({ ...item, streak: 0, at })
  else if (open && open.streak < 1) rest.push({ ...open, streak: open.streak + 1, day: today, at })
  else rest.push({ key: item.key, gone: true, at })
  writeStore(MISTAKES, rest.slice(-400))
}

const NONE: Mistake[] = []
export function useMistakes(): Mistake[] {
  const all = useStore<(Mistake | Solved)[]>(MISTAKES, NONE)
  return useMemo(() => all.filter((m): m is Mistake => !('gone' in m)), [all])
}
