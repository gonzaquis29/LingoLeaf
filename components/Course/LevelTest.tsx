'use client'

import { useState } from 'react'
import { Choices } from '@/components/Course/Items'
import { useStore, writeStore } from '@/lib/localStore'
import { COLORS } from '@/lib/theme'
import type { Item } from '@/lib/practice'

export interface Stage {
  level: string
  items: Item[]
}

// Sube de nivel mientras se acierten al menos dos tercios; el primero que no, es donde empezar.
export function LevelTest({ language, stages }: { language: string; stages: Stage[] }) {
  const saved = useStore<string>(`lf-level-${language}`, '')
  const [stage, setStage] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState('')
  const current = stages[stage]

  function next() {
    const right = current.items.filter((i) => answers[i.key] === i.correct_index).length
    const passed = right * 3 >= current.items.length * 2
    if (passed && stage + 1 < stages.length) return setStage(stage + 1)
    writeStore(`lf-level-${language}`, current.level)
    setResult(
      passed
        ? `Superaste hasta ${current.level}, el nivel más alto que hay. Practica con ${current.level} y los simulacros.`
        : `Empieza en ${current.level}.`
    )
  }

  if (result)
    return (
      <div>
        <p className="text-lg font-bold">{result}</p>
        <p className="mt-2 text-sm" style={{ color: COLORS.muted }}>Es una orientación con pocas preguntas, no una certificación.</p>
        <button type="button" className="mt-3 text-sm underline" onClick={() => { setResult(''); setStage(0); setAnswers({}) }}>Repetir la prueba</button>
      </div>
    )

  return (
    <div>
      {saved && stage === 0 && <p className="mb-3 text-sm">Tu último resultado: {saved}.</p>}
      <p className="mb-4 text-sm font-bold">Nivel {current.level} ({stage + 1} de {stages.length})</p>
      <div className="flex flex-col gap-5">
        {current.items.map((item) => (
          <Choices key={item.key} item={item} chosen={answers[item.key]} reveal={false} onChoose={(i) => setAnswers((a) => ({ ...a, [item.key]: i }))} />
        ))}
      </div>
      <button
        type="button"
        disabled={current.items.some((i) => answers[i.key] === undefined)}
        onClick={next}
        className="mt-6 rounded-full px-6 py-3 text-sm font-bold text-white disabled:opacity-40"
        style={{ background: COLORS.ink }}
      >
        Continuar
      </button>
    </div>
  )
}
