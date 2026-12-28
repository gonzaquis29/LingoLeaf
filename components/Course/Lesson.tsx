'use client'

import { useState } from 'react'
import { useStore, writeStore } from '@/lib/localStore'
import { Practice, type Finish, type PracticeItem } from '@/components/Course/Practice'

export interface Step {
  key: 'words' | 'talk' | 'grammar' | 'listen' | 'practice'
  label: string
  body: React.ReactNode
}

// La lección por pasos, con un solo botón para seguir.
export function Lesson({ id, steps, items, finish, aside }: { id: string; steps: Step[]; items: PracticeItem[]; finish: Finish; aside?: React.ReactNode }) {
  const saved = useStore<number>(`lf-step-${id}`, 0)
  const [chosen, setChosen] = useState<number | null>(null)
  const current = Math.min(chosen ?? saved, steps.length - 1)

  function go(n: number) {
    setChosen(n)
    if (n > saved) writeStore(`lf-step-${id}`, n)
    window.speechSynthesis?.cancel()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const next = steps[current + 1]
  const grammar = steps.findIndex((s) => s.key === 'grammar')
  return (
    <div className="lg:mt-6 lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[180px_minmax(0,1fr)_280px]">
      <div className="mt-4 flex gap-1.5 lg:sticky lg:top-6 lg:mt-0 lg:flex-col" role="tablist" aria-label="Partes de la lección">
        {steps.map((s, n) => (
          <button key={s.key} type="button" role="tab" aria-selected={n === current} onClick={() => go(n)} className="min-w-0 flex-1 border-t-4 pt-1.5 text-left text-xs font-bold lg:flex-none lg:border-l-4 lg:border-t-0 lg:py-2.5 lg:pl-3 lg:text-[15px]" style={{ borderColor: n === current ? 'var(--lime)' : n <= saved ? 'var(--accent)' : 'var(--line)', color: n === current ? 'var(--ink)' : n <= saved ? 'var(--accent)' : 'var(--muted)' }}>
            <span className="block truncate">{s.label}</span>
          </button>
        ))}
      </div>
      <div className="min-w-0">
      {steps.map((s, n) => (
        <div key={s.key} hidden={n !== current} className="mt-5">
          {s.key === 'practice' ? (
            <Practice items={items} finish={finish} onRule={grammar >= 0 ? () => go(grammar) : undefined}>{s.body}</Practice>
          ) : (
            s.body
          )}
        </div>
      ))}
      {next && (
        <div className="sticky bottom-[calc(68px+env(safe-area-inset-bottom))] -mx-4 mt-6 flex items-center justify-between gap-3 border-t bg-white px-4 py-3 md:bottom-0 lg:mx-0 lg:px-0" style={{ borderColor: 'var(--line)' }}>
          <span className="text-sm" style={{ color: 'var(--muted)' }}>Paso {current + 1} de {steps.length}</span>
          <button type="button" className="lf-btn" onClick={() => go(current + 1)}>Seguir a {next.label} →</button>
        </div>
      )}
      </div>
      {aside && <aside className="hidden xl:sticky xl:top-6 xl:mt-5 xl:block">{aside}</aside>}
    </div>
  )
}
