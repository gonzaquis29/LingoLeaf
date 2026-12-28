'use client'

import Link from 'next/link'
import { useStore } from '@/lib/localStore'
import { useDone } from '@/components/Course/Done'

// La siguiente lección sin terminar, desde el nivel que dio la prueba.
export function TodayLesson({ language, lessons }: { language: string; lessons: { id: string; title: string; level: string }[] }) {
  const done = useDone()
  const level = useStore<string>(`lf-level-${language}`, '')
  const start = Math.max(0, lessons.findIndex((l) => l.level === level))
  const next = [...lessons.slice(start), ...lessons.slice(0, start)].find((l) => !done.includes(l.id))
  if (!next) return <p>Terminaste todas las lecciones disponibles.</p>
  return (
    <Link href={`/course/${next.id}`} className="font-bold underline">
      {next.level} · {next.title}
    </Link>
  )
}
