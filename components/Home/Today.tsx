'use client'

import Link from 'next/link'
import { useStore, writeStore } from '@/lib/localStore'
import { useNext, type PathUnit } from '@/components/Home/Path'
import { Photo } from '@/components/Shared/Photo'
import { DAILY_GOAL, POINTS } from '@/lib/limits'
import { levelStep } from '@/lib/languages'

type Unit = PathUnit & { photo: string; intro: string }

export interface Reading {
  id: string
  title: string
  detail: string
  step: number
}

// La lección que sigue.
export function TodayHero({ language, lessons, langName, photo }: { language: string; lessons: Unit[]; langName: string; photo: string }) {
  const { next } = useNext(language, lessons)
  const lesson = lessons.find((l) => l.id === next?.id)
  const level = lessons.filter((l) => l.level === lesson?.level)
  return (
    <section className="lf-hero min-h-[340px]">
      <Photo src={lesson?.photo ?? photo} eager sizes="(min-width: 1024px) 900px, 100vw" />
      <div className="p-6 lg:p-9">
        {lesson ? (
          <>
            <p className="text-sm font-bold" style={{ color: 'var(--lime)' }}>{langName} {lesson.levelText} · Lección {level.indexOf(lesson) + 1} de {level.length}</p>
            <h1 className="mt-2 max-w-[16ch] text-3xl font-extrabold leading-[1.05]">{lesson.title}</h1>
            <p className="mt-2 max-w-[52ch] text-base">{lesson.intro}</p>
            <Link href={`/course/${lesson.id}`} className="lf-btn lf-btn-lime lf-tap mt-4">Empezar la lección →</Link>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-extrabold leading-tight">{lessons.length ? 'Terminaste el curso disponible' : 'Sigue leyendo'}</h1>
            <Link href={lessons.length ? '/practice' : '/library'} className="lf-btn lf-btn-lime lf-tap mt-4">{lessons.length ? 'Seguir practicando' : 'Ir a Leer'}</Link>
          </>
        )}
      </div>
    </section>
  )
}

// El plan: primero la lección, después el repaso si hay tarjetas y una lectura de tu nivel.
export function TodayPlan({ language, lessons, due, reviewed, readings, readToday }: { language: string; lessons: Unit[]; due: number; reviewed: number; readings: Reading[]; readToday: boolean }) {
  const { next, done } = useNext(language, lessons)
  const stored = useStore<{ day: string; id: string } | null>(`lf-lesson-day-${language}`, null)
  const doneToday = stored?.day === new Date().toLocaleDateString('en-CA') && done.includes(stored.id) ? lessons.find((l) => l.id === stored.id) : undefined
  const lesson = doneToday ?? lessons.find((l) => l.id === next?.id)
  // Nunca por encima de tu nivel.
  const mine = levelStep(next?.level ?? lessons.at(-1)?.level ?? 'A1')
  const reading = readings.filter((r) => r.step <= mine).sort((a, b) => b.step - a.step)[0]
  const steps = [
    ...(lesson ? [{ key: 'lesson', done: !!doneToday, href: `/course/${lesson.id}`, title: lesson.title, detail: doneToday ? 'Lección hecha hoy' : `Lección · ${lesson.words} palabras`, action: 'Empezar' }] : []),
    ...(due || reviewed ? [{ key: 'review', done: due === 0, href: '/review', title: 'Repaso', detail: due ? `${due} ${due === 1 ? 'tarjeta' : 'tarjetas'}` : `${reviewed} ${reviewed === 1 ? 'palabra repasada' : 'palabras repasadas'} hoy`, action: 'Repasar' }] : []),
    ...(reading || readToday ? [{ key: 'read', done: readToday, href: reading && !readToday ? `/reader/${reading.id}` : '/library', title: readToday ? 'Lectura' : reading!.title, detail: readToday ? 'Lectura hecha hoy' : reading!.detail, action: 'Leer' }] : []),
  ]
  const current = steps.find((s) => !s.done)
  if (!steps.length) return null
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-xl font-extrabold">Tu plan de hoy</h2>
        <span className="text-sm" style={{ color: 'var(--muted)' }}>{steps.filter((s) => s.done).length} de {steps.length}</span>
      </div>
      <ol className="lf-plan">
        {steps.map((s, n) => (
          <li key={s.key}>
            <span className="lf-dot" data-state={s.done ? 'done' : s === current ? 'now' : undefined} aria-hidden="true">{s.done ? '✓' : n + 1}</span>
            <Link href={s.href} className="min-w-0 flex-1 rounded-2xl px-3.5 py-2.5" style={{ background: s === current ? 'var(--accent-soft)' : undefined }}>
              <b className="block text-lg" style={{ color: s.done ? 'var(--muted)' : undefined }}>{s.title}</b>
              <span className="block text-sm" style={{ color: 'var(--muted)' }}>{s.detail}</span>
              {s === current && <span className="lf-btn mt-2.5 flex w-full">{s.action} →</span>}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

export const GOALS = [
  { points: 15, name: 'Tranquilo', detail: 'una lección corta o unos repasos' },
  { points: DAILY_GOAL, name: 'Constante', detail: 'una lección, el repaso y una lectura' },
  { points: 60, name: 'Intenso', detail: 'dos lecciones y mucha práctica' },
]
export const useGoal = () => useStore<number>('lf-goal', DAILY_GOAL)

export function WeekPanel({ days, today, streak }: { days: [string, number][]; today: string; streak: number }) {
  const goal = useGoal()
  const points = days.find(([d]) => d === today)?.[1] ?? 0
  return (
    <section className="lf-panel">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-extrabold">{streak ? `${streak} ${streak === 1 ? 'día seguido' : 'días seguidos'}` : 'Empieza tu racha hoy'}</h2>
        <span className="text-sm" style={{ color: 'var(--muted)' }}>{points} de {goal} puntos</span>
      </div>
      <div className="lf-meter mt-2" role="progressbar" aria-label="Meta de hoy" aria-valuenow={Math.min(points, goal)} aria-valuemin={0} aria-valuemax={goal}><i style={{ width: `${Math.min(100, (100 * points) / goal)}%` }} /></div>
      <ul className="mt-4 flex justify-between">
        {days.map(([d, n]) => (
          <li key={d} className="flex flex-col items-center gap-1 text-xs font-bold" style={{ color: d === today ? undefined : 'var(--muted)' }}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full" style={n ? { background: 'var(--accent)', color: 'var(--lime)' } : d === today ? { border: '2px dashed var(--accent)' } : { background: 'var(--accent-soft)' }}><span className="sr-only">{n} puntos</span>{n ? <span aria-hidden="true">✓</span> : ''}</span>
            {'DLMMJVS'[new Date(`${d}T12:00:00Z`).getUTCDay()]}
          </li>
        ))}
      </ul>
      <details className="mt-3 text-sm">
        <summary className="font-bold underline">Cómo se suman puntos</summary>
        <p className="mt-2" style={{ color: 'var(--muted)' }}>Lección {POINTS.lesson}, lectura {POINTS.reading}, práctica con tiempo {POINTS.exam}, completar frases o preguntas de una lectura {POINTS.practice}, parejas {POINTS.game} y cada tarjeta repasada {POINTS.review}.</p>
        <label className="mt-3 block font-bold">
          Meta diaria
          <select value={goal} onChange={(e) => writeStore('lf-goal', Number(e.target.value))} className="lf-option mt-1 block w-full px-3 py-2 text-base font-normal">
            {GOALS.map((g) => <option key={g.points} value={g.points}>{g.name}: {g.points} puntos</option>)}
          </select>
        </label>
      </details>
    </section>
  )
}
