'use client'

import { Fragment, useState } from 'react'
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
export function useNext(language: string, lessons: PathUnit[]) {
  const done = useDone()
  const level = useStore<string>(`lf-level-${language}`, '')
  const start = Math.max(0, lessons.findIndex((l) => l.level === level))
  return { done, next: [...lessons.slice(start), ...lessons.slice(0, start)].find((l) => !done.includes(l.id)) }
}

const STEPS = 5

// El curso como un camino: pestañas por nivel, foto por lección y un punto de control cada tres.
export function CoursePath({ language, lessons }: { language: string; lessons: (PathUnit & { photo: string })[] }) {
  const { done, next } = useNext(language, lessons)
  const levels = [...new Set(lessons.map((l) => l.level))]
  const [chosen, setChosen] = useState<string | null>(null)
  const level = chosen ?? next?.level ?? levels[0]
  const units = lessons.filter((l) => l.level === level)
  const finished = units.filter((u) => done.includes(u.id)).length
  const pct = units.length ? Math.round((100 * finished) / units.length) : 0
  const tested = useStore<string>(`lf-level-${language}`, '')
  if (!level) return null
  return (
    <section className="mb-8">
      {!tested && done.filter(Boolean).every((id) => !lessons.some((l) => l.id === id)) && levels.length > 1 && (
        <Link href="/level" className="lf-panel lf-card mb-4 flex items-center justify-between gap-3">
          <span><b className="block">¿Ya sabes algo?</b><small style={{ color: 'var(--muted)' }}>Haz la prueba de nivel y empieza donde te toca.</small></span>
          <span className="lf-round">→</span>
        </Link>
      )}
      <div className="lf-scroll-x -mx-4 mb-6 flex gap-2.5 px-4" role="tablist" aria-label="Nivel">
        {levels.map((l) => {
          const all = lessons.filter((x) => x.level === l)
          const on = l === level
          return (
            <button key={l} type="button" role="tab" aria-selected={on} onClick={() => setChosen(l)} className="min-w-[78px] flex-1 rounded-2xl border-[1.5px] px-2 py-3" style={{ background: on ? 'var(--accent)' : '#fff', borderColor: on ? 'var(--accent)' : 'var(--line)', color: on ? '#fff' : undefined }}>
              <b className="block text-lg">{levelName(l)}</b>
              <small className="text-xs" style={{ color: on ? 'var(--lime)' : 'var(--muted)' }}>{all.filter((x) => done.includes(x.id)).length} de {all.length}</small>
            </button>
          )
        })}
      </div>
      <div className="mb-2 flex items-baseline justify-between">
        <h2 className="text-[22px] font-extrabold">Nivel {levelName(level)}</h2>
        <small style={{ color: 'var(--muted)' }}>{pct} %</small>
      </div>
      <div className="lf-meter mb-4"><i style={{ width: `${pct}%` }} /></div>
      <ol className="lf-path flex flex-col gap-1.5 lg:grid lg:grid-cols-2 lg:gap-4 xl:grid-cols-3">
        {units.map((u, n) => (
          <Fragment key={u.id}>
            <Row unit={u} number={n + 1} done={done.includes(u.id)} now={next?.id === u.id} />
            {n % 3 === 2 && (
              <li className="lg:col-span-full">
                <Link href={`/course/check?u=${units.slice(n - 2, n + 1).map((x) => x.id).join(',')}`} className="lf-tap flex items-center gap-4 rounded-[20px] p-3">
                  <span className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border-[3px] border-dashed bg-white text-2xl" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }} aria-hidden="true">↻</span>
                  <span className="flex-1">
                    <small className="block text-xs" style={{ color: 'var(--muted)' }}>Punto de control</small>
                    <b className="block">Repaso de las lecciones {n - 1} a {n + 1}</b>
                    <small style={{ color: 'var(--muted)' }}>Preguntas mezcladas de las tres</small>
                  </span>
                  <span className="lf-round !bg-white border">→</span>
                </Link>
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </section>
  )
}

function Row({ unit, number, done, now }: { unit: PathUnit & { photo: string }; number: number; done: boolean; now: boolean }) {
  const step = useStore<number>(`lf-step-${unit.id}`, 0)
  return (
    <li>
      <Link href={`/course/${unit.id}`} className="lf-tap flex h-full items-center gap-4 rounded-[20px] p-3 lg:flex-col lg:items-stretch lg:gap-2 lg:border" style={{ borderColor: 'var(--line)', background: now ? 'var(--accent-soft)' : undefined }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={unit.photo} alt="" loading="lazy" className="lf-thumb lg:!h-[150px] lg:!w-full lg:!shadow-none" />
        <span className="min-w-0 flex-1">
          <small className="block text-xs" style={{ color: 'var(--muted)' }}>Lección {number}</small>
          <b className="block leading-tight">{unit.title}</b>
          <small style={{ color: now ? 'var(--accent)' : 'var(--muted)', fontWeight: now ? 700 : 400 }}>
            {unit.words} palabras{done ? ' · terminada' : step ? ` · paso ${Math.min(step + 1, STEPS)} de ${STEPS}` : ''}
          </small>
        </span>
        <span className="lf-round lg:hidden" style={done ? { background: 'var(--accent)', color: '#fff' } : now ? { background: 'var(--lime)' } : { background: '#fff', border: '1.5px solid var(--line)' }}>
          {done ? '✓' : now ? '▶' : '→'}
        </span>
      </Link>
    </li>
  )
}
