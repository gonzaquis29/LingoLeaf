'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Choices } from '@/components/Course/Items'
import { VoiceNotice } from '@/components/Audio/VoiceNotice'
import { useStore, writeStore } from '@/lib/localStore'
import { enqueue } from '@/lib/outbox'
import type { Item } from '@/lib/practice'
import type { Language } from '@/types'

export interface Stage {
  level: string
  name: string
  first: string
  items: Item[]
}

// Sube de nivel mientras se acierten al menos dos tercios; el primero que no, es donde empezar.
export function LevelTest({ language, stages }: { language: Language; stages: Stage[] }) {
  const saved = useStore<string>(`lf-level-${language}`, '')
  const [stage, setStage] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState<{ stage: Stage; top: boolean; right: number } | null>(null)
  const current = stages[stage]

  function next() {
    const right = current.items.filter((i) => answers[i.key] === i.correct_index).length
    const passed = right * 3 >= current.items.length * 2
    window.scrollTo({ top: 0 })
    if (passed && stage + 1 < stages.length) return setStage(stage + 1)
    writeStore(`lf-level-${language}`, current.level)
    if (stage > 0) void enqueue({ type: 'placed', language, level: current.level })
    setResult({ stage: current, top: passed, right })
  }

  if (result)
    return (
      <div className="lf-panel text-center">
        <p style={{ color: 'var(--muted)' }}>{result.top ? 'Superaste todos los niveles del curso' : 'Tu punto de partida'}</p>
        <p className="text-3xl font-extrabold" style={{ color: 'var(--accent)' }}>{result.stage.name}</p>
        <p className="mt-1">Acertaste {result.right} de {result.stage.items.length} en este nivel.</p>
        {stage > 0 && <p className="mx-auto mt-2 max-w-[52ch]">Las palabras de los niveles anteriores ya cuentan como conocidas. Desde la próxima semana te preguntamos algunas cada día para comprobarlo.</p>}
        <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>Es una orientación para empezar, no una certificación. Siempre puedes entrar a las lecciones de otro nivel.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href={`/course/${result.stage.first}`} className="lf-btn">Empezar mi primera lección →</Link>
          <button type="button" className="lf-btn lf-btn-soft" onClick={() => { setResult(null); setStage(0); setAnswers({}) }}>Repetir la prueba</button>
        </div>
      </div>
    )

  const blanks = current.items.filter((i) => answers[i.key] === undefined).length
  return (
    <div>
      {saved && stage === 0 && <p className="mb-3 text-sm">Tu último resultado: {stages.find((s) => s.level === saved)?.name ?? saved}.</p>}
      <div className="mb-6 flex items-center gap-3">
        <div className="lf-meter flex-1"><i style={{ width: `${(100 * stage) / stages.length}%` }} /></div>
        <b className="text-sm">Nivel {current.name}</b>
      </div>
      <div className="flex flex-col gap-7">
        {current.items.map((item) => (
          <Choices key={item.key} item={item} chosen={answers[item.key]} reveal={false} onChoose={(i) => setAnswers((a) => ({ ...a, [item.key]: i }))} />
        ))}
      </div>
      <VoiceNotice language={language} />
      <button type="button" onClick={next} className="lf-btn mt-6">{blanks ? `Continuar (${blanks} en blanco)` : 'Continuar'}</button>
    </div>
  )
}
