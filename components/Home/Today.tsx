'use client'

import Link from 'next/link'
import { useDone } from '@/components/Course/Done'
import { useStore } from '@/lib/localStore'
import { useNext, type PathUnit } from '@/components/Home/Path'

type Unit = PathUnit & { photo: string; intro: string }

export interface Reading {
  id: string
  title: string
  detail: string
}

// Portada del día: la lección que sigue, el plan con un solo siguiente paso y las lecciones del nivel.
export function TodayHero({ language, lessons, langName, photo }: { language: string; lessons: Unit[]; langName: string; photo: string }) {
  const { next } = useNext(language, lessons)
  const lesson = lessons.find((l) => l.id === next?.id)
  return (
    <section className="lf-hero min-h-[430px] md:min-h-[360px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo} alt="" />
      <div className="p-6 md:p-9">
        {lesson ? (
          <>
            <p className="text-[13px] font-bold" style={{ color: 'var(--lime)' }}>
              {langName} {lesson.level.replace('HSK', 'HSK ')} · Lección {lessons.filter((l) => l.level === lesson.level).indexOf(lesson) + 1} de {lessons.filter((l) => l.level === lesson.level).length}
            </p>
            <h1 className="mt-2 max-w-[12ch] text-[40px] font-extrabold leading-[1.04] md:text-[46px]">{lesson.title}</h1>
            <p className="mt-2 max-w-[46ch] text-[15px] opacity-90">{lesson.intro}</p>
            <Link href={`/course/${lesson.id}`} className="lf-btn lf-btn-lime lf-tap mt-4">Continuar →</Link>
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

export function TodayPlan({ language, lessons, due, reviewed, reading }: { language: string; lessons: Unit[]; due: number; reviewed: number; reading?: Reading }) {
  const { next } = useNext(language, lessons)
  const done = useDone()
  const lessonToday = useStore<string>('lf-lesson-day', '') === new Date().toLocaleDateString('en-CA')
  const steps = [
    { key: 'review', done: due === 0, href: '/review', title: 'Repaso', detail: due === 0 ? (reviewed ? `${reviewed} ${reviewed === 1 ? 'palabra' : 'palabras'} · hecho` : 'No hay tarjetas pendientes') : `${due} ${due === 1 ? 'palabra' : 'palabras'}`, action: 'Repasar' },
    ...(next ? [{ key: 'lesson', done: lessonToday, href: `/course/${next.id}`, title: next.title, detail: done.length > 1 ? 'Lección · sigue donde vas' : 'Lección', action: 'Seguir' }] : []),
    ...(reading ? [{ key: 'read', done: false, href: `/reader/${reading.id}`, title: reading.title, detail: reading.detail, action: 'Leer' }] : []),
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

export function LessonTiles({ language, lessons }: { language: string; lessons: Unit[] }) {
  const { done, next } = useNext(language, lessons)
  const level = lessons.find((l) => l.id === next?.id)?.level ?? lessons[0]?.level
  const stored = useStore<string>(`lf-level-${language}`, '')
  const shown = lessons.filter((l) => l.level === (level ?? stored))
  if (!shown.length) return null
  return (
    <section className="mt-8">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-[22px] font-extrabold">Tu curso</h2>
        <Link href="/course" className="text-[15px] font-bold" style={{ color: 'var(--accent)' }}>Ver todo</Link>
      </div>
      <ul className="lf-scroll-x -mx-4 flex snap-x gap-3.5 px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 xl:grid-cols-5">
        {shown.map((u) => (
          <li key={u.id} className="w-[160px] shrink-0 snap-start lg:w-auto">
            <Link href={`/course/${u.id}`} className="lf-tap block">
              <span className="relative mb-2 block aspect-[4/5] overflow-hidden rounded-[18px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={u.photo} alt="" loading="lazy" className="h-full w-full object-cover" />
                {done.includes(u.id) ? (
                  <i className="absolute left-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold not-italic" style={{ color: 'var(--accent)' }}>✓ Terminada</i>
                ) : next?.id === u.id ? (
                  <i className="absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-xs font-extrabold not-italic" style={{ background: 'var(--lime)', color: 'var(--accent-strong)' }}>Sigues aquí</i>
                ) : null}
              </span>
              <small className="block text-xs" style={{ color: 'var(--muted)' }}>{u.words} palabras</small>
              <b className="block text-[15px] leading-tight">{u.title}</b>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
