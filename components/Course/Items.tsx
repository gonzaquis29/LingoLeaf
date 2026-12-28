'use client'

import { useState } from 'react'
import { shuffledOrder } from '@/lib/shuffle'
import { recordAnswer } from '@/lib/localStore'
import { COLORS } from '@/lib/theme'
import type { Item } from '@/lib/practice'

export function PlayButton({ src, label = 'Escuchar' }: { src: string; label?: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        className="rounded-full px-4 py-2 text-sm font-bold"
        style={{ background: COLORS.mossSoft, color: COLORS.ink }}
        onClick={() => new Audio(src).play().then(() => setFailed(false), () => setFailed(true))}
      >
        ▶ {label}
      </button>
      {failed && <span className="text-xs">No se pudo reproducir.</span>}
    </span>
  )
}

export function Choices({ item, chosen, reveal, onChoose }: { item: Item; chosen?: number; reveal: boolean; onChoose: (i: number) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{item.question}</legend>
      {item.audio && (
        <div className="mb-2">
          <PlayButton src={item.audio} />
          <span className="block text-[10.5px]" style={{ color: COLORS.muted }}>{item.credit}</span>
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        {shuffledOrder(item.key, item.options.length).map((i) => {
          const mark = !reveal ? '' : i === item.correct_index ? '✓ ' : chosen === i ? '✗ ' : ''
          return (
            <button
              key={i}
              type="button"
              disabled={reveal}
              aria-pressed={chosen === i}
              onClick={() => onChoose(i)}
              className="rounded-lg px-3 py-2.5 text-left text-sm"
              style={{
                background: mark === '✓ ' ? COLORS.stateKnownSoft : mark === '✗ ' ? COLORS.stateNewSoft : COLORS.mossSoft,
                color: COLORS.ink,
                boxShadow: !reveal && chosen === i ? `inset 0 0 0 2px ${COLORS.ink}` : undefined,
              }}
            >
              {mark}
              {item.options[i]}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

// Cada pregunta se corrige al elegir; los fallos quedan en "Mis errores".
export function ItemQuiz({ items }: { items: Item[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  if (!items.length) return null
  const done = items.filter((i) => answers[i.key] !== undefined)
  const right = done.filter((i) => answers[i.key] === i.correct_index).length
  return (
    <div className="mt-4 flex flex-col gap-4">
      {items.map((item) => (
        <Choices
          key={item.key}
          item={item}
          chosen={answers[item.key]}
          reveal={answers[item.key] !== undefined}
          onChoose={(i) => {
            setAnswers((a) => ({ ...a, [item.key]: i }))
            recordAnswer(item, i === item.correct_index)
          }}
        />
      ))}
      <p role="status" className="text-sm" style={{ color: COLORS.muted }}>
        {done.length === items.length ? `Resultado: ${right} de ${items.length}.` : `Respondidas ${done.length} de ${items.length}.`}
        {done.length > 0 && (
          <button type="button" className="ml-3 underline" onClick={() => setAnswers({})}>Repetir</button>
        )}
      </p>
    </div>
  )
}
