'use client'

import Link from 'next/link'
import { useStore } from '@/lib/localStore'
import { useDone } from '@/components/Course/Done'

export interface PathUnit {
  id: string
  title: string
  level: string
  words: number
}

const levelName = (level: string) => level.replace('HSK', 'HSK ')

// La siguiente lección sin terminar, empezando por el nivel que dio la prueba.
function useNext(language: string, lessons: PathUnit[]) {
  const done = useDone()
  const level = useStore<string>(`lf-level-${language}`, '')
  const start = Math.max(0, lessons.findIndex((l) => l.level === level))
  return { done, next: [...lessons.slice(start), ...lessons.slice(0, start)].find((l) => !done.includes(l.id)) }
}

export function NextLesson({ language, lessons }: { language: string; lessons: PathUnit[] }) {
  const { done, next } = useNext(language, lessons)
  const finished = lessons.filter((l) => done.includes(l.id)).length
  return (
    <div className="lf-panel">
      <p className="text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>Sigue tu curso</p>
      {next ? (
        <>
          <p className="font-jakarta mt-1 text-xl font-extrabold">{next.title}</p>
          <p className="text-sm opacity-70">{levelName(next.level)} · {next.words} palabras</p>
          <Link href={`/course/${next.id}`} className="lf-btn mt-3 w-full">Empezar lección</Link>
        </>
      ) : (
        <p className="mt-1 font-bold">Terminaste todas las lecciones disponibles. 🎉</p>
      )}
      <div className="mt-4 h-2.5 overflow-hidden rounded-full" style={{ background: 'var(--accent-soft)' }}>
        <div className="h-full rounded-full" style={{ width: `${lessons.length ? (100 * finished) / lessons.length : 0}%`, background: 'var(--accent)' }} />
      </div>
      <p className="mt-1 text-xs opacity-60">{finished} de {lessons.length} lecciones</p>
    </div>
  )
}

// El curso como un camino: un bloque por nivel, con su avance.
export function CoursePath({ language, lessons }: { language: string; lessons: PathUnit[] }) {
  const { done, next } = useNext(language, lessons)
  const levels = [...new Set(lessons.map((l) => l.level))]
  return (
    <>
      {levels.map((level) => {
        const units = lessons.filter((l) => l.level === level)
        const finished = units.filter((u) => done.includes(u.id)).length
        return (
          <section key={level} className="mb-8">
            <div className="lf-hero mb-4 flex items-center justify-between" style={{ padding: '14px 20px', borderRadius: 20 }}>
              <h2 className="font-jakarta text-lg font-extrabold">Nivel {levelName(level)}</h2>
              <span className="text-sm font-bold">{finished}/{units.length}</span>
            </div>
            <ol className="relative flex flex-col gap-3">
              {units.map((u, n) => {
                const isDone = done.includes(u.id)
                const isNext = next?.id === u.id
                return (
                  <li key={u.id}>
                    <Link href={`/course/${u.id}`} className="lf-tap flex items-center gap-4">
                      <span
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-extrabold"
                        style={{
                          background: isDone ? 'oklch(62% 0.16 145)' : isNext ? 'var(--accent)' : '#fff',
                          color: isDone || isNext ? '#fff' : '#8a857c',
                          border: isDone || isNext ? 'none' : '2px solid var(--line)',
                          boxShadow: isNext ? '0 0 0 6px var(--accent-soft)' : '0 4px 0 rgba(0,0,0,0.08)',
                        }}
                      >
                        {isDone ? '✓' : n + 1}
                      </span>
                      <span className="lf-panel flex-1" style={{ padding: '12px 16px', borderColor: isNext ? 'var(--accent)' : undefined }}>
                        <b className="block text-[15px]">{u.title}</b>
                        <span className="text-xs opacity-60">{u.words} palabras</span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}
    </>
  )
}
