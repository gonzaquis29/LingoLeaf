'use client'

import { useSyncExternalStore } from 'react'
import { sync } from '@/app/actions/sync'
import { dayIn } from '@/lib/streak'
import type { Grade, Language } from '@/types'
import type { Activity } from '@/lib/activity'

// Cola de cambios por guardar. Cada acción se anota primero en este navegador y luego se envía: si no hay
// red, si el servidor falla o si se cierra la pestaña, queda aquí y se reintenta sola.
type Body =
  | { type: 'review'; vocabId: string; grade: Grade }
  | { type: 'words'; language: Language; known?: boolean; words: { word: string; meaning: string; context?: string; textId?: string }[] }
  | { type: 'placed'; language: Language; level: string }
  | { type: 'study'; kind: Activity }
  | { type: 'read'; textId: string; pct: number }
  | { type: 'progress'; key: string; value: string }
export type Op = Body & { id: string; at: number; day: string; owner?: string }
export interface SyncResult {
  userId: string | null
  done: string[]
  added: Record<string, number>
  merged: Record<string, string>
}

const KEY = 'lf-outbox'
export const OWNER = 'lf-owner'
const MAX = 500
const WEEK = 7 * 86400000
const listeners = new Set<() => void>()
const waiting = new Map<string, (added: number | null) => void>()
let failed = false
let running: Promise<void> | null = null
let timer: ReturnType<typeof setTimeout> | undefined
let tries = 0
let onMerged: (key: string, value: string) => void = () => {}
export const whenMerged = (fn: typeof onMerged) => void (onMerged = fn)

function read(): Op[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as Op[]
  } catch {
    return []
  }
}
// Lo de otra cuenta que usó este navegador se queda esperando a que esa cuenta vuelva.
const mine = () => {
  const owner = localStorage.getItem(OWNER)
  return read().filter((o) => !o.owner || !owner || o.owner === owner)
}
function write(ops: Op[]) {
  try {
    if (ops.length) localStorage.setItem(KEY, JSON.stringify(ops))
    else localStorage.removeItem(KEY)
  } catch {
    // almacenamiento lleno o bloqueado: se intenta enviar igual en esta sesión
  }
  listeners.forEach((cb) => cb())
}

// Anota un cambio y lo envía. Devuelve cuántas palabras nuevas se guardaron, o null si quedó en espera.
export function enqueue(body: Body): Promise<number | null> {
  const op: Op = {
    ...body,
    id: crypto.randomUUID(),
    at: Date.now(),
    day: dayIn(Intl.DateTimeFormat().resolvedOptions().timeZone),
    owner: localStorage.getItem(OWNER) ?? undefined,
  }
  // De un mismo progreso solo importa el último valor; de una lectura, lo más lejos que se llegó.
  const rest = read().filter((o) => !(op.type === 'progress' && o.type === 'progress' && o.key === op.key) && !(op.type === 'read' && o.type === 'read' && o.textId === op.textId && o.pct <= op.pct))
  write([...rest.filter((o) => Date.now() - o.at < WEEK), op].slice(-MAX))
  const answer = new Promise<number | null>((resolve) => {
    waiting.set(op.id, resolve)
    setTimeout(() => {
      if (waiting.delete(op.id)) resolve(null)
    }, 4000)
  })
  // El progreso cambia a cada toque: se junta un momento antes de enviarlo.
  schedule(body.type === 'progress' ? 1200 : 0)
  return answer
}

function schedule(delay: number) {
  if (delay === 0) {
    clearTimeout(timer)
    timer = undefined
    void flush()
  } else if (!timer) timer = setTimeout(() => { timer = undefined; void flush() }, delay)
}

export function flush(): Promise<void> {
  running ??= send().finally(() => {
    running = null
    // Lo que llegó mientras se enviaba.
    if (!failed && mine().length) schedule(50)
  })
  return running
}

async function send() {
  const batch = mine().slice(0, 25)
  if (!batch.length) return
  try {
    if (!navigator.onLine) throw new Error('sin conexión')
    const result = await sync(batch)
    if (!result.userId) {
      // Sesión cerrada: se conserva para cuando vuelva a entrar la misma cuenta.
      failed = true
      return
    }
    const done = new Set(result.done)
    write(read().filter((o) => !done.has(o.id)))
    for (const [key, value] of Object.entries(result.merged)) onMerged(key, value)
    for (const id of done) {
      waiting.get(id)?.(result.added[id] ?? 0)
      waiting.delete(id)
    }
    failed = batch.some((o) => !done.has(o.id) && (!o.owner || o.owner === result.userId))
  } catch {
    failed = true
  }
  if (failed) {
    tries++
    clearTimeout(timer)
    timer = undefined
    schedule(Math.min(60000, 2000 * 2 ** tries))
  } else tries = 0
  listeners.forEach((cb) => cb())
}

const subscribe = (cb: () => void) => (listeners.add(cb), () => void listeners.delete(cb))
// Cambios que no se pudieron enviar todavía (0 mientras todo va bien).
export const usePending = () => useSyncExternalStore(subscribe, () => (failed ? mine().length : 0), () => 0)
