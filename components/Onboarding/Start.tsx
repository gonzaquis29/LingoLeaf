'use client'

import { useState, useTransition } from 'react'
import { startLearning } from '@/app/actions/onboarding'
import { GOALS } from '@/components/Home/Today'
import { FormError } from '@/components/Shared/Field'
import { WHY } from '@/lib/why'
import { rememberGoal, writeStore } from '@/lib/localStore'
import type { Language } from '@/types'

// Cuatro preguntas, un toque cada una, y a la primera lección.
export function Start({ languages }: { languages: { code: Language; flag: string; name: string; detail: string }[] }) {
  const [language, setLanguage] = useState<Language | null>(null)
  const [why, setWhy] = useState(false)
  const [knows, setKnows] = useState<boolean | null>(null)
  const [failed, setFailed] = useState(false)
  const [pending, start] = useTransition()
  const step = language === null ? 0 : !why ? 1 : knows === null ? 2 : 3

  function finish(points: number) {
    writeStore('lf-goal', points)
    rememberGoal()
    start(async () => {
      const result = await startLearning(language!, knows!)
      if (result?.error) setFailed(true)
    })
  }

  const questions = [
    { title: '¿Qué idioma quieres aprender?', options: languages.map((l) => ({ name: `${l.flag} ${l.name}`, detail: l.detail, pick: () => setLanguage(l.code) })) },
    { title: '¿Para qué lo quieres?', options: WHY.map((w) => ({ name: w.name, detail: w.detail, pick: () => { writeStore('lf-why', w.key); setWhy(true) } })) },
    { title: '¿Cuánto sabes ya?', options: [
      { name: 'Empiezo de cero', detail: 'Vas directo a la primera lección', pick: () => setKnows(false) },
      { name: 'Ya sé algo', detail: 'Una prueba corta dice por dónde seguir', pick: () => setKnows(true) },
    ] },
    { title: '¿Qué ritmo te va bien?', options: GOALS.map((g) => ({ name: g.name, detail: `Cada día: ${g.detail}`, pick: () => finish(g.points) })) },
  ]
  const current = questions[step]
  return (
    <div>
      <div className="mb-6 flex gap-1.5" role="img" aria-label={`Pregunta ${step + 1} de 4`}>
        {questions.map((_, i) => <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i <= step ? 'var(--accent)' : 'var(--line)' }} />)}
      </div>
      <h1 className="mb-5 text-2xl font-extrabold">{current.title}</h1>
      <div className="flex flex-col gap-3">
        {current.options.map((o) => (
          <button key={o.name} type="button" disabled={pending} onClick={o.pick} className="lf-option px-5 py-4 text-left">
            <b className="block text-lg">{o.name}</b>
            <span className="text-sm" style={{ color: 'var(--muted)' }}>{o.detail}</span>
          </button>
        ))}
      </div>
      {step > 0 && !pending && <button type="button" className="mt-4 text-sm underline" onClick={() => (step === 3 ? setKnows(null) : step === 2 ? setWhy(false) : setLanguage(null))}>← Volver</button>}
      {pending && <p role="status" className="mt-4 text-sm">Preparando tu curso…</p>}
      <FormError>{failed && 'No se pudo guardar. Revisa tu conexión y toca otra vez.'}</FormError>
      <p className="mt-5 text-sm" style={{ color: 'var(--muted)' }}>Puedes cambiar todo esto cuando quieras.</p>
    </div>
  )
}
