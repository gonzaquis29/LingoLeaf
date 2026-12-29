'use client'

import { ItemQuiz } from '@/components/Course/Items'
import { enqueue } from '@/lib/outbox'
import type { Language } from '@/types'

interface Question {
  id: string
  question: string
  options: string[]
  correct_index: number
}

// Preguntas sobre toda la lectura; los fallos también van a «Mis errores».
export function ComprehensionQuiz({ questions, language }: { questions: Question[]; language: Language }) {
  if (!questions.length) return null
  return (
    <section className="lf-panel mt-8">
      <h2 className="text-lg font-extrabold">¿Cuánto entendiste?</h2>
      <ItemQuiz items={questions.map((q) => ({ ...q, key: `read-${q.id}`, language }))} onFinish={() => void enqueue({ type: 'study', kind: 'practice' })} />
    </section>
  )
}
