'use client'

import { useCompleted } from '@/components/Course/Flow'
import { ItemQuiz } from '@/components/Course/Items'
import type { Item } from '@/lib/practice'
import type { Question } from '@/lib/course'
import type { Language } from '@/types'

export function Quiz({ id, language, questions }: { id: string; language: Language; questions: Question[] }) {
  const completed = useCompleted()
  return <ItemQuiz onFinish={completed} items={questions.map((q, n) => ({ ...q, key: `${id}-${n}`, language }))} />
}

export function FinishedItems({ items }: { items: Item[] }) {
  return <ItemQuiz items={items} onFinish={useCompleted()} />
}
