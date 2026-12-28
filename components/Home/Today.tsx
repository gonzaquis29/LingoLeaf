'use client'

import Link from 'next/link'
import { useStore } from '@/lib/localStore'
import { useNext, type PathUnit } from '@/components/Home/Path'

type Unit = PathUnit & { photo: string; intro: string }

export interface Reading {
  id: string
  title: string
  detail: string
  level: string
}

// Portada del día: la lección que sigue.
export function TodayHero({ language, lessons, langName, photo }: { language: string; lessons: Unit[]; langName: string; photo: string }) {
  const { next } = useNext(language, lessons)
  const lesson = lessons.find((l) => l.id === next?.id)
  return (
    <section className="lf-hero min-h-[360px] md:min-h-[320px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo} alt="" />
      <div className="p-6 md:p-9">
        {lesson ? (
          <>
            <p className="text-[13px] font-bold" style={{ color: 'var(--lime)' }}>
              Sigue · {langName} {lesson.level.replace('HSK', 'HSK ')} · Lección {lessons.filter((l) => l.level === lesson.level).indexOf(lesson) + 1} de {lessons.filter((l) => l.level === lesson.level).length}
            </p>
            <h1 className="mt-2 max-w-[12ch] text-[40px] font-extrabold leading-[1.04] md:text-[46px]">{lesson.title}</h1>
            <p className="mt-2 max-w-[46ch] text-[15px] opacity-90">{lesson.intro}</p>
            <Link href={`/course/${lesson.id}`} className="lf-btn lf-btn-lime lf-tap mt-4">Empezar →</Link>
          </>
        ) : (
          <>
            <h1 className="text-[36px] font-extrabold leading-tight">{lessons.length ? 'Terminaste el curso disponible' : 'Sigue leyendo'}</h1>
            <Link href="/review" className="lf-btn lf-btn-lime lf-tap mt-4">Repasar</Link>
          </>
        )}
      </div>
    </section>
  )
}

const RANK: Record<string, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6, HSK1: 1, HSK2: 2, HSK3: 3 }

// El plan: repaso, la lección ya hecha hoy (la que sigue está en la portada) y una lectura de tu nivel.
export function TodayPlan({ language, lessons, due, reviewed, readings }: { language: string; lessons: Unit[]; due: number; reviewed: number; readings: Reading[] }) {
  const { next } = useNext(language, lessons)
  const stored = useStore<{ day: string; id: string } | null>(`lf-lesson-day-${language}`, null)
  const doneToday = stored?.day === new Date().toLocaleDateString('en-CA') ? lessons.find((l) => l.id === stored.id) : undefined
  // Nunca por encima de tu nivel.
  const mine = RANK[next?.level ?? lessons.at(-1)?.level ?? 'A1'] ?? 1
  const reading = readings.filter((r) => (RANK[r.level] ?? 1) <= mine).sort((a, b) => (RANK[b.level] ?? 1) - (RANK[a.level] ?? 1))[0]
  const steps = [
    { key: 'review', done: due === 0, href: '/review', title: 'Repaso', detail: due === 0 ? (reviewed ? `${reviewed} ${reviewed === 1 ? 'palabra' : 'palabras'} · hecho` : 'No hay tarjetas pendientes') : `${due} ${due === 1 ? 'tarjeta' : 'tarjetas'}`, action: 'Repasar' },
    ...(doneToday ? [{ key: 'lesson', done: true, href: `/course/${doneToday.id}`, title: doneToday.title, detail: 'Lección · hecha hoy', action: 'Ver' }] : []),
    reading
      ? { key: 'read', done: false, href: `/reader/${reading.id}`, title: reading.title, detail: reading.detail, action: 'Leer' }
      : { key: 'read', done: false, href: '/library', title: 'Elige una lectura', detail: 'En Leer', action: 'Ver textos' },
  ]
  const current = steps.find((s) => !s.done)
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-[22px] font-extrabold">Tu plan de hoy</h2>
        <span className="text-sm" style={{ color: 'var(--muted)' }}>{steps.filter((s) => s.done).length} de {steps.length}</span>
      </div>
      <ol className="lf-plan">
        {steps.map((s, n) => (
          <li key={s.key}>
            <span className="lf-dot" data-state={s.done ? 'done' : s === current ? 'now' : undefined}>{s.done ? '✓' : n + 1}</span>
            <Link href={s.href} className="min-w-0 flex-1 rounded-2xl px-3.5 py-2.5" style={{ background: s === current ? 'var(--accent-soft)' : undefined }}>
              <b className={`block ${s === current ? 'text-[19px]' : 'text-base'}`} style={{ color: s.done ? 'var(--muted)' : undefined }}>{s.title}</b>
              <small className="text-[13px]" style={{ color: 'var(--muted)' }}>{s.detail}</small>
              {s === current && <span className="lf-btn mt-2.5 flex w-full">{s.action} →</span>}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
