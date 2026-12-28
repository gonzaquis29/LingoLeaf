'use client'

import { ItemQuiz } from '@/components/Course/Items'
import type { Question } from '@/lib/course'
import type { Language } from '@/types'

export function Quiz({ id, language, questions }: { id: string; language: Language; questions: Question[] }) {
  return <ItemQuiz items={questions.map((q, n) => ({ ...q, key: `${id}-${n}`, language }))} />
}
