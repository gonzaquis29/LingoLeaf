'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { rememberGoal, useStore, writeStore } from '@/lib/localStore'
import { WHY, type Why } from '@/lib/why'
import { useNext, type PathUnit } from '@/components/Home/Path'
import { Photo } from '@/components/Shared/Photo'
import { DAILY_GOAL, newPerDay, POINTS, sessionSize } from '@/lib/limits'
import { levelStep } from '@/lib/languages'

type Unit = PathUnit & { photo: string; intro: string }

export interface Reading {
  id: string
  title: string
  detail: string
  step: number
}

// Cuántas sesiones de repaso acumuladas son demasiadas.
const BEHIND = 2

// La lección que sigue.
export function TodayHero({ language, lessons, langName, photo, words }: { language: string; lessons: Unit[]; langName: string; photo: string; words: number }) {
  const { next } = useNext(language, lessons)
  const goal = useGoal()
  const lesson = lessons.find((l) => l.id === next?.id)
  const level = lessons.filter((l) => l.level === lesson?.level)
  // Con el repaso muy atrasado, otra lección solo suma más olvido.
  if (words > BEHIND * sessionSize(goal))
    return (
      <section className="lf-hero min-h-[340px]">
        <Photo src={photo} eager sizes="(min-width: 1024px) 900px, 100vw" />
        <div className="p-6 lg:p-9">
          <p className="text-sm font-bold" style={{ color: 'var(--lime)' }}>{words} palabras esperan repaso</p>
          <h1 className="mt-2 max-w-[18ch] text-3xl font-extrabold leading-[1.05]">Hoy conviene ponerse al día</h1>
          <p className="mt-2 max-w-[52ch] text-base">Van en sesiones cortas, primero las más atrasadas. La lección nueva puede esperar uno o dos días.</p>
          <Link href="/review" className="lf-btn lf-btn-lime lf-tap mt-4">Repasar ahora →</Link>
          {lesson && <Link href={`/course/${lesson.id}`} className="ml-4 inline-block py-3 text-sm font-bold underline">Ir igual a la lección</Link>}
        </div>
      </section>
    )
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

// El plan: primero recordar lo de antes, después la lección y una lectura de tu nivel. Cabe en el ritmo elegido.
export function TodayPlan({ language, lessons, words, rules, reviewed, readings, readToday }: { language: string; lessons: Unit[]; words: number; rules: number; reviewed: number; readings: Reading[]; readToday: boolean }) {
  const { next, done } = useNext(language, lessons)
  const stored = useStore<{ day: string; id: string } | null>(`lf-lesson-day-${language}`, null)
  const doneToday = stored?.day === new Date().toLocaleDateString('en-CA') && done.includes(stored.id) ? lessons.find((l) => l.id === stored.id) : undefined
  const lesson = doneToday ?? lessons.find((l) => l.id === next?.id)
  // Nunca por encima de tu nivel.
  const mine = levelStep(next?.level ?? lessons.at(-1)?.level ?? 'A1')
  const reading = readings.filter((r) => r.step <= mine).sort((a, b) => b.step - a.step)[0]
  const size = sessionSize(useGoal())
  // Con una sesión hecha hoy, el repaso cuenta como cumplido aunque queden más.
  const due = words + rules
  const reviewDone = due === 0 || reviewed >= size
  const behind = words > BEHIND * size
  const cards = [words > 0 && (words > size ? `${size} de ${words} palabras` : `${words} ${words === 1 ? 'palabra' : 'palabras'}`), rules > 0 && `${rules} de gramática`].filter(Boolean).join(' y ')
  const steps = [
    ...(due || reviewed ? [{ key: 'review', done: reviewDone, href: '/review', title: 'Repaso', detail: reviewDone ? `${reviewed} ${reviewed === 1 ? 'palabra repasada' : 'palabras repasadas'} hoy${due ? `, quedan ${due}` : ''}` : cards, action: 'Repasar' }] : []),
    ...(lesson && (!behind || doneToday) ? [{ key: 'lesson', done: !!doneToday, href: `/course/${lesson.id}`, title: lesson.title, detail: doneToday ? 'Lección hecha hoy' : `Lección · ${lesson.words} palabras`, action: 'Empezar' }] : []),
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
  { points: 15, name: 'Tranquilo', detail: `unos repasos o media lección, y hasta ${newPerDay(15)} palabras nuevas` },
  { points: DAILY_GOAL, name: 'Constante', detail: `el repaso y una lección, y hasta ${newPerDay(DAILY_GOAL)} palabras nuevas` },
  { points: 60, name: 'Intenso', detail: `dos lecciones con repaso y lectura, y hasta ${newPerDay(60)} palabras nuevas` },
]
export const useGoal = () => useStore<number>('lf-goal', DAILY_GOAL)

export function WeekPanel({ days, today, streak }: { days: [string, number][]; today: string; streak: number }) {
  const goal = useGoal()
  const router = useRouter()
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
          <select value={goal} onChange={(e) => { writeStore('lf-goal', Number(e.target.value)); rememberGoal(); router.refresh() }} className="lf-option mt-1 block w-full px-3 py-2 text-base font-normal">
            {GOALS.map((g) => <option key={g.points} value={g.points}>{g.name}: {g.points} puntos</option>)}
          </select>
        </label>
      </details>
    </section>
  )
}

// Para qué se aprende: acerca lo que sirve para eso. Se puede cambiar aquí mismo.
export function WhyPanel({ language }: { language: string }) {
  const why = useStore<Why | ''>('lf-why', '')
  const chosen = WHY.find((w) => w.key === why)
  const link = chosen?.links[language]
  return (
    <section className="lf-panel">
      <h2 className="text-lg font-extrabold">{chosen ? `Aprendes ${chosen.short}` : '¿Para qué aprendes?'}</h2>
      {link && <p className="mt-1 text-base">Te va a servir: <Link href={link[0]} className="font-bold underline" style={{ color: 'var(--accent)' }}>{link[1]}</Link>.</p>}
      <details className="mt-2 text-sm" open={!chosen || undefined}>
        <summary className="font-bold underline">{chosen ? 'Cambiar' : 'Elegir'}</summary>
        <div className="mt-3 flex flex-wrap gap-2">{WHY.map((w) => <button key={w.key} type="button" aria-pressed={w.key === why} className="lf-chip lf-pick" onClick={() => writeStore('lf-why', w.key)}>{w.name}</button>)}</div>
      </details>
    </section>
  )
}
