'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heard, Options } from '@/components/Course/Items'
import { recordAnswer, useMistakes, type Mistake } from '@/lib/localStore'
import type { Language } from '@/types'

export function MistakeCount({ language }: { language: string }) {
  return <>{useMistakes().filter((m) => m.language === language).length}</>
}

export function Mistakes({ language }: { language: Language }) {
  const all = useMistakes().filter((m) => m.language === language)
  const [current, setCurrent] = useState<{ item: Mistake; chosen: number } | null>(null)
  const picked = current?.item ?? all[0]
  if (!picked)
    return (
      <div className="lf-panel text-center">
        <p className="mb-4">No tienes errores pendientes. Aquí aparecen las preguntas que falles en lecciones y lecturas.</p>
        <Link href="/course" className="lf-btn">Ir al curso</Link>
      </div>
    )
  const item = { ...picked, language }
  return (
    <div>
      <p className="mb-5 text-base" style={{ color: 'var(--muted)' }}>{all.length === 1 ? 'Queda 1' : `Quedan ${all.length}`}. Cada una sale de la lista al acertarla dos veces seguidas.</p>
      <h2 className="mb-4 text-xl font-extrabold">{item.question}</h2>
      <Heard item={item} />
      <Options item={item} chosen={current?.chosen} reveal={current !== null} onChoose={(i) => { setCurrent({ item: picked, chosen: i }); recordAnswer(item, i === item.correct_index) }} />
      {current && <button type="button" autoFocus className="lf-btn mt-5" onClick={() => setCurrent(null)}>{all.length ? 'Siguiente' : 'Terminar'}</button>}
    </div>
  )
}
