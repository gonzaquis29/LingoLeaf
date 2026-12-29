'use client'

import { useMemo } from 'react'
import { useRaw, writeRaw } from '@/lib/localStore'
import { doneIds, formatDone, parseDone } from '@/lib/merge'

// Lecciones terminadas (se guardan en el navegador y en tu cuenta).
const KEY = 'lf-course-done'
export function useDone(): string[] {
  const raw = useRaw(KEY)
  return useMemo(() => doneIds(raw), [raw])
}

export function markDone(id: string, done: boolean) {
  const map = parseDone(localStorage.getItem(KEY) ?? '')
  map.set(id, { done, at: Date.now() })
  writeRaw(KEY, formatDone(map))
}

export function DoneMark({ id }: { id: string }) {
  return useDone().includes(id) ? <span aria-label="terminada">✓ </span> : null
}
