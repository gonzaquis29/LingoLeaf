'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { useRaw, writeRaw } from '@/lib/localStore'
import { recordStudy } from '@/app/actions/course'
import { saveWords } from '@/app/actions/vocabulary'

// Lecciones terminadas (se guardan en el navegador y en tu cuenta).
const KEY = 'lf-course-done'
export const useDone = () => useRaw(KEY).split(',')

export function DoneMark({ id }: { id: string }) {
  return useDone().includes(id) ? <span aria-label="terminada">✓ </span> : null
}

// Terminar una lección la marca, manda sus palabras al repaso y suma a la meta del día.
export function FinishLesson({ id, language, words, nextId }: { id: string; language: import('@/types').Language; words: { word: string; meaning: string }[]; nextId?: string }) {
  const done = useDone()
  const isDone = done.includes(id)
  const [added, setAdded] = useState<number | null>(null)
  const [pending, start] = useTransition()

  function finish() {
    writeRaw(KEY, [...done, id].filter(Boolean).join(','))
    start(async () => {
      const result = await saveWords(words, language)
      await recordStudy(10)
      setAdded(result.added)
    })
  }

  return (
    <div className="lf-panel mt-12 text-center">
      {isDone ? (
        <>
          <p className="lf-completion-icon text-4xl" aria-hidden="true">🎉</p>
          <p className="font-jakarta text-lg font-extrabold">Lección terminada</p>
          {added !== null && added > 0 && <p className="mt-1 text-sm">{added} {added === 1 ? 'palabra nueva' : 'palabras nuevas'} en tu repaso.</p>}
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {nextId && <Link href={`/course/${nextId}`} className="lf-btn">Siguiente lección</Link>}
            <Link href="/review" className="lf-btn lf-btn-soft">Repasar</Link>
            <button type="button" className="text-sm underline" onClick={() => writeRaw(KEY, done.filter((x) => x && x !== id).join(','))}>Desmarcar</button>
          </div>
        </>
      ) : (
        <>
          <p className="mb-3 text-sm">Al terminar, sus palabras pasan a tu repaso.</p>
          <button type="button" className="lf-btn" disabled={pending} onClick={finish}>Terminar lección</button>
        </>
      )}
    </div>
  )
}
