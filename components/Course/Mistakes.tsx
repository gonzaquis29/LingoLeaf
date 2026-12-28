'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Choices } from '@/components/Course/Items'
import { recordAnswer, useMistakes, type Mistake } from '@/lib/localStore'
import type { Item } from '@/lib/practice'

export function MistakeCount({ language }: { language: string }) {
  return <>{useMistakes().filter((m) => m.language === language).length}</>
}

export function Mistakes({ language }: { language: string }) {
  const all = useMistakes().filter((m) => m.language === language)
  const [current, setCurrent] = useState<{ item: Mistake; chosen: number } | null>(null)
  const item = current?.item ?? all[0]
  if (!item)
    return (
      <div className="lf-panel text-center">
        <p className="mb-4">No tienes errores pendientes. Aquí aparecen las preguntas que falles en lecciones y simulacros.</p>
        <Link href="/course" className="lf-btn">Ir al curso</Link>
      </div>
    )
  return (
    <div>
      <p className="mb-4 text-sm">Pendientes: {all.length}. Cada una sale de la lista al acertarla dos veces seguidas.</p>
      <Choices
        item={item as unknown as Item}
        chosen={current?.chosen}
        reveal={current !== null}
        onChoose={(i) => {
          setCurrent({ item, chosen: i })
          recordAnswer(item, i === item.correct_index)
        }}
      />
      {current && (
        <button type="button" className="mt-4 text-sm font-bold underline" onClick={() => setCurrent(null)}>Siguiente</button>
      )}
    </div>
  )
}
