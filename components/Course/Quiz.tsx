'use client'

import { useState } from 'react'
import { shuffledOrder } from '@/lib/shuffle'
import { COLORS } from '@/lib/theme'
import type { Question } from '@/lib/course'

// Todas las preguntas a la vista; cada una se corrige al elegir. Lleva la cuenta de aciertos.
export function Quiz({ id, questions }: { id: string; questions: Question[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  if (!questions.length) return null
  const done = Object.keys(answers).length
  const right = questions.filter((q, n) => answers[n] === q.correct_index).length
  return (
    <div className="mt-4 flex flex-col gap-4">
      {questions.map((q, n) => (
        <fieldset key={n}>
          <legend className="mb-2 text-sm font-semibold">{q.question}</legend>
          <div className="flex flex-col gap-1.5">
            {shuffledOrder(`${id}-${n}`, q.options.length).map((i) => {
              const answered = answers[n] !== undefined
              const mark = !answered ? '' : i === q.correct_index ? '✓ ' : answers[n] === i ? '✗ ' : ''
              return (
                <button
                  key={i}
                  type="button"
                  disabled={answered}
                  onClick={() => setAnswers((a) => ({ ...a, [n]: i }))}
                  className="rounded-lg px-3 py-2.5 text-left text-sm"
                  style={{
                    background: !mark ? COLORS.mossSoft : mark === '✓ ' ? COLORS.stateKnownSoft : COLORS.stateNewSoft,
                    color: COLORS.ink,
                  }}
                >
                  {mark}
                  {q.options[i]}
                </button>
              )
            })}
          </div>
        </fieldset>
      ))}
      <p role="status" className="text-sm" style={{ color: COLORS.muted }}>
        {done === questions.length ? `Resultado: ${right} de ${questions.length}.` : `Respondidas ${done} de ${questions.length}.`}
        {done > 0 && (
          <button type="button" className="ml-3 underline" onClick={() => setAnswers({})}>
            Repetir
          </button>
        )}
      </p>
    </div>
  )
}
