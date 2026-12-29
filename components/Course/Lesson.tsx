'use client'

import { useState } from 'react'
import { useStore, writeStore } from '@/lib/localStore'
import { Practice, type Finish } from '@/components/Course/Practice'
import type { Item } from '@/lib/practice'

export interface Step {
  key: 'words' | 'talk' | 'grammar' | 'listen' | 'speak' | 'practice'
  label: string
  body?: React.ReactNode
}

// La lección por pasos, con un solo botón para seguir. La foto grande sale solo en el primero.
export function Lesson({ id, steps, items, finish, hero, back, aside }: { id: string; steps: Step[]; items: Item[]; finish: Finish; hero: React.ReactNode; back: React.ReactNode; aside?: React.ReactNode }) {
  const saved = useStore<number>(`lf-step-${id}`, 0)
  const [chosen, setChosen] = useState<number | null>(null)
  const current = Math.min(chosen ?? saved, steps.length - 1)

  function go(n: number) {
    setChosen(n)
    if (n > saved) writeStore(`lf-step-${id}`, n)
    window.speechSynthesis?.cancel()
    window.scrollTo({ top: 0 })
  }

  const next = steps[current + 1]
  const grammar = steps.findIndex((s) => s.key === 'grammar')
  return (
    <>
      {current === 0 ? hero : (
        <div className="flex items-center gap-3 border-b pb-3" style={{ borderColor: 'var(--line)' }}>
          {back}
          <h1 className="truncate text-lg font-extrabold">{finish.goal}</h1>
        </div>
      )}
      <div className="lg:mt-6 lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[180px_minmax(0,1fr)_280px]">
        <nav className="mt-4 flex gap-1.5 lg:sticky lg:top-6 lg:mt-0 lg:flex-col" aria-label="Partes de la lección">
          {steps.map((s, n) => (
            <button key={s.key} type="button" aria-current={n === current ? 'step' : undefined} aria-label={s.label} onClick={() => go(n)} className="min-w-0 flex-1 border-t-4 pt-1.5 text-left text-xs font-bold lg:flex-none lg:border-l-4 lg:border-t-0 lg:py-2.5 lg:pl-3 lg:text-base" style={{ borderColor: n === current ? 'var(--lime)' : n <= saved ? 'var(--accent)' : 'var(--line)', color: n === current ? 'var(--ink)' : n <= saved ? 'var(--accent)' : 'var(--muted)' }}>
              <span className="hidden truncate sm:block">{s.label}</span>
            </button>
          ))}
        </nav>
        <div className="min-w-0">
          <p className="mt-2 text-sm font-bold sm:hidden" style={{ color: 'var(--muted)' }}>{current + 1} de {steps.length} · {steps[current].label}</p>
          {steps.map((s, n) => (
            <div key={s.key} hidden={n !== current} className="mt-5 lg:mt-0">
              {s.key === 'practice' ? <Practice items={items} finish={finish} onRule={grammar >= 0 ? () => go(grammar) : undefined} /> : s.body}
            </div>
          ))}
          {next && (
            <div className="lf-dock sticky -mx-4 mt-6 flex items-center justify-between gap-3 border-t bg-white px-4 py-3 lg:mx-0 lg:px-0" style={{ borderColor: 'var(--line)' }}>
              <span className="text-sm" style={{ color: 'var(--muted)' }}><span className="hidden sm:inline">Paso {current + 1} de {steps.length}</span></span>
              <button type="button" className="lf-btn" onClick={() => go(current + 1)}>{next.label} →</button>
            </div>
          )}
        </div>
        {aside && <aside className="hidden xl:sticky xl:top-6 xl:block">{aside}</aside>}
      </div>
    </>
  )
}
