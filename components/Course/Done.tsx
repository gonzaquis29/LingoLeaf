'use client'

import { useRaw } from '@/lib/localStore'

// Lecciones terminadas (se guardan en el navegador y en tu cuenta).
const KEY = 'lf-course-done'
export const useDone = () => useRaw(KEY).split(',')

export function DoneMark({ id }: { id: string }) {
  return useDone().includes(id) ? <span aria-label="terminada">✓ </span> : null
}

