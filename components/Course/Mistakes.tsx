'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Ask } from '@/components/Course/Ask'
import { localDay, recordAnswer, useMistakes, type Mistake } from '@/lib/localStore'
import type { Language } from '@/types'

export function MistakeCount({ language }: { language: string }) {
  return <>{useMistakes().filter((m) => m.language === language).length}</>
}

export function Mistakes({ language }: { language: Language }) {
  const all = useMistakes().filter((m) => m.language === language)
  const today = localDay()
  const ready = all.filter((m) => m.day !== today)
  const waiting = all.length - ready.length
  const [turn, setTurn] = useState(0)
  const [held, setHeld] = useState<{ item: Mistake; ok: boolean } | null>(null)
  // La pregunta contestada se queda en pantalla hasta pulsar «Siguiente», aunque ya haya salido de la lista.
  const picked = held?.item ?? ready[0]
  if (!picked)
    return (
      <div className="lf-panel text-center">
        <p className="mx-auto mb-4 max-w-[48ch]">{waiting ? `Por hoy está. ${waiting === 1 ? 'Queda 1' : `Quedan ${waiting}`} por confirmar otro día: así se sabe que lo aprendiste y no que lo recordabas de hace un minuto.` : 'No tienes errores pendientes. Aquí aparecen las preguntas que falles en lecciones y lecturas.'}</p>
        <Link href="/course" className="lf-btn">Ir al curso</Link>
      </div>
    )
  const item = { ...picked, language }
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start lg:gap-8">
      <div className="lf-panel lg:!p-7">
        <h2 className="mb-4 text-xl font-extrabold">{item.question}</h2>
        <Ask key={turn} item={item} onAnswer={(ok) => { setHeld({ item: picked, ok }); recordAnswer(item, ok) }} />
        {held && <button type="button" autoFocus className="lf-btn mt-5" onClick={() => { setHeld(null); setTurn(turn + 1) }}>{ready.length ? 'Siguiente' : 'Terminar'}</button>}
      </div>
      <aside className="mt-5 lg:mt-0">
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          <div className="lf-panel !p-4"><dt className="text-sm" style={{ color: 'var(--muted)' }}>Para hoy</dt><dd className="text-2xl font-extrabold">{ready.length}</dd></div>
          <div className="lf-panel !p-4"><dt className="text-sm" style={{ color: 'var(--muted)' }}>Para confirmar otro día</dt><dd className="text-2xl font-extrabold">{waiting}</dd></div>
        </dl>
        <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>Cada una sale de la lista cuando la aciertas en dos días distintos.</p>
      </aside>
    </div>
  )
}
