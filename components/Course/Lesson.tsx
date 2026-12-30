'use client'

import { useState, type ReactNode } from 'react'
import { useStore, writeStore } from '@/lib/localStore'
import { FlowPart } from '@/components/Course/Flow'
import { Practice, type Finish } from '@/components/Course/Practice'
import type { Item } from '@/lib/practice'

export interface Part {
  title: string
  body: ReactNode
  /** Hay algo que hacer antes de seguir; si no se hace, el botón dice «Saltar». */
  exercise?: boolean
}
export interface Step {
  key: 'words' | 'talk' | 'grammar' | 'listen' | 'speak' | 'practice'
  label: string
  parts: Part[]
}

// La lección en pantallas cortas y en orden: un solo botón lleva por todas, sin saltarse ninguna.
export function Lesson({ id, steps, rounds, finish, hero, back, aside }: { id: string; steps: Step[]; rounds: Item[][]; finish: Finish; hero: ReactNode; back: ReactNode; aside?: ReactNode }) {
  const saved = useStore<number>(`lf-step-${id}`, 0)
  const [chosen, setChosen] = useState<{ step: number; part: number } | null>(null)
  const [completed, setCompleted] = useState<string[]>([])
  const [jumped, setJumped] = useState<string[]>([])
  const step = Math.min(chosen?.step ?? saved, steps.length - 1)
  const parts = steps[step].parts
  const part = Math.min(chosen?.part ?? 0, Math.max(0, parts.length - 1))

  function go(n: number, p = 0) {
    setChosen({ step: n, part: p })
    if (n > saved) writeStore(`lf-step-${id}`, n)
    window.speechSynthesis?.cancel()
    window.scrollTo({ top: 0 })
  }

  const name = (s: number, p: number) => `${s}-${p}`
  const pending = parts[part]?.exercise && !completed.includes(name(step, part))
  const grammar = steps.findIndex((s) => s.key === 'grammar')
  const skipped = steps.flatMap((s, n) => s.parts.flatMap((p, m) => (jumped.includes(name(n, m)) && !completed.includes(name(n, m)) ? [{ title: p.title, open: () => go(n, m) }] : [])))
  function forward() {
    if (pending) setJumped([...jumped, name(step, part)])
    if (part + 1 < parts.length) go(step, part + 1)
    else go(step + 1)
  }
  const total = steps.reduce((n, s) => n + Math.max(1, s.parts.length), 0)
  const at = steps.slice(0, step).reduce((n, s) => n + Math.max(1, s.parts.length), 0) + part

  return (
    <>
      {step === 0 && part === 0 ? hero : (
        <div className="flex items-center gap-3 border-b pb-3" style={{ borderColor: 'var(--line)' }}>
          {back}
          <h1 className="truncate text-lg font-extrabold">{finish.goal}</h1>
        </div>
      )}
      <div className="lg:mt-6 lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[180px_minmax(0,1fr)_280px]">
        <nav className="mt-4 flex gap-1.5 lg:sticky lg:top-6 lg:mt-0 lg:flex-col" aria-label="Partes de la lección">
          {steps.map((s, n) => (
            <button key={s.key} type="button" aria-current={n === step ? 'step' : undefined} aria-label={s.label} onClick={() => go(n)} className="min-w-0 flex-1 border-t-4 pt-1.5 text-left text-xs font-bold lg:flex-none lg:border-l-4 lg:border-t-0 lg:py-2.5 lg:pl-3 lg:text-base" style={{ borderColor: n === step ? 'var(--lime)' : n <= saved ? 'var(--accent)' : 'var(--line)', color: n === step ? 'var(--ink)' : n <= saved ? 'var(--accent)' : 'var(--muted)' }}>
              <span className="hidden truncate sm:block">{s.label}</span>
            </button>
          ))}
        </nav>
        <div className="min-w-0">
          <p className="mb-1 mt-2 text-sm font-bold lg:mt-0" style={{ color: 'var(--muted)' }}>
            <span className="sm:hidden">{steps[step].label}{parts.length > 1 && ' · '}</span>{parts.length > 1 && `${part + 1} de ${parts.length}`}
          </p>
          {steps.map((s, n) =>
            s.key === 'practice' ? (
              <div key={s.key} hidden={n !== step} className="mt-3"><Practice rounds={rounds} finish={finish} skipped={skipped} onRule={grammar >= 0 ? () => go(grammar) : undefined} /></div>
            ) : (
              s.parts.map((p, m) => (
                <section key={name(n, m)} hidden={n !== step || m !== part}>
                  <h2 className="mb-3 text-xl font-extrabold">{p.title}</h2>
                  <FlowPart value={() => setCompleted((all) => (all.includes(name(n, m)) ? all : [...all, name(n, m)]))}>{p.body}</FlowPart>
                </section>
              ))
            )
          )}
          {steps[step].key !== 'practice' && (
            <div className="lf-dock sticky mt-6 flex items-center justify-between gap-3">
              {part > 0 || step > 0
                ? <button type="button" className="px-1 py-2 text-sm font-bold" style={{ color: 'var(--muted)' }} onClick={() => (part > 0 ? go(step, part - 1) : go(step - 1, Math.max(0, steps[step - 1].parts.length - 1)))}>← Anterior</button>
                : <span />}
              <span className="hidden text-sm sm:inline" style={{ color: 'var(--muted)' }}>{at + 1} de {total}</span>
              <button type="button" className={pending ? 'lf-btn lf-btn-soft' : 'lf-btn'} onClick={forward}>{pending ? 'Saltar por ahora' : 'Continuar →'}</button>
            </div>
          )}
        </div>
        {/* Los apuntes no acompañan a lo que se responde de memoria: darían la respuesta. */}
        {aside && ['talk', 'grammar', 'speak'].includes(steps[step].key) && <aside className="hidden xl:sticky xl:top-6 xl:block">{aside}</aside>}
      </div>
    </>
  )
}
