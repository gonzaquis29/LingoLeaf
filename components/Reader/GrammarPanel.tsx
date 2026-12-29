'use client'

import { useState } from 'react'
import { Choices } from '@/components/Course/Items'
import { recordAnswer } from '@/lib/localStore'
import { t } from '@/lib/i18n/t'
import type { GrammarPoint } from '@/types'

function GrammarQuiz({ point }: { point: GrammarPoint }) {
  const [chosen, setChosen] = useState<number>()
  const item = { key: `gram-${point.id}`, language: point.language, question: point.quiz_question!, options: point.quiz_options ?? [], correct_index: point.quiz_correct_index ?? 0 }
  return (
    <div className="mt-4 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
      <Choices item={item} chosen={chosen} reveal={chosen !== undefined} onChoose={(i) => { setChosen(i); recordAnswer(item, i === item.correct_index) }} />
    </div>
  )
}

// Gramática que aparece en la lectura, junto al texto y aparte del significado de cada palabra.
export function GrammarPanel({ points, sentences }: { points: GrammarPoint[]; sentences: string[] }) {
  return (
    <section>
      <h2 className="mb-3 text-lg font-extrabold">{t('reader_grammar_title')}</h2>
      <div className="flex flex-col gap-3">
        {points.map((point, n) => (
          <details key={point.id} open={n === 0} className="lf-panel !p-4">
            <summary className="font-bold">{point.title}</summary>
            {sentences[point.sentence_index] && <p className="mt-2 rounded-xl px-3 py-2 text-base" lang={point.language} style={{ background: 'var(--accent-soft)' }}>{sentences[point.sentence_index]}</p>}
            <p className="mt-2 text-sm">{point.body}</p>
            {point.quiz_question && <GrammarQuiz point={point} />}
          </details>
        ))}
      </div>
    </section>
  )
}
