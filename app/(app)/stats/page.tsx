import type { Metadata } from 'next'
import { courseProfile, missing } from '@/lib/courseProfile'
import { shiftDay } from '@/lib/streak'
import { languageName } from '@/lib/languages'
import { lessonsOf } from '@/lib/course'
import { Page } from '@/components/Layout/Page'
import { LessonsDone, WeekBars } from '@/components/Home/Stats'
import type { Activity } from '@/lib/activity'

export const metadata: Metadata = { title: 'Progreso' }

const KIND: Record<Activity, [one: string, many: string]> = {
  review: ['tarjeta repasada', 'tarjetas repasadas'],
  lesson: ['lección terminada', 'lecciones terminadas'],
  reading: ['lectura terminada', 'lecturas terminadas'],
  exam: ['práctica con tiempo', 'prácticas con tiempo'],
  practice: ['ronda de ejercicios', 'rondas de ejercicios'],
  game: ['partida de parejas', 'partidas de parejas'],
}
const SHADE = ['var(--accent-soft)', '#bcd9cd', '#5fa38a', '#0e5a45']

export default async function StatsPage() {
  const { supabase, userId, lang, today, streak, header } = await courseProfile()
  // Doce semanas completas, de lunes a domingo, que terminan en la actual.
  const weekday = (new Date(`${today}T12:00:00Z`).getUTCDay() + 6) % 7
  const first = shiftDay(today, -weekday - 77)
  const monday = shiftDay(today, -weekday)
  const kinds = Object.keys(KIND) as Activity[]
  const count = (status: string) => supabase.from('vocabulary').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('language', lang).eq('status', status)
  const [{ data: history, error }, known, learning, fresh, { count: read }, ...events] = await Promise.all([
    supabase.from('daily_stats').select('date, words_seen').eq('user_id', userId).gte('date', first),
    count('known'), count('learning'), count('new'),
    supabase.from('reading_progress').select('text_id', { count: 'exact', head: true }).eq('user_id', userId).eq('completed', true),
    ...kinds.map((kind) => supabase.from('study_events').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('kind', kind).gte('day', monday)),
  ])
  if (error) throw new Error(`Base de datos: ${error.message}`)
  const points = new Map(history.map((h) => [h.date as string, h.words_seen as number]))
  const days = Array.from({ length: 84 }, (_, i) => shiftDay(first, i))
  const active = days.filter((d) => points.get(d)).length
  const week = events.flatMap((e, i) => (e.count && !missing(e.error) ? [`${e.count} ${KIND[kinds[i]][e.count === 1 ? 0 : 1]}`] : []))
  const states = [['Conocidas', known.count ?? 0, '#0e5a45'], ['Aprendiendo', learning.count ?? 0, '#c98a1b'], ['Nuevas', fresh.count ?? 0, '#c4472f']] as const
  const total = states.reduce((n, s) => n + s[1], 0)
  const label = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('es', { day: 'numeric', month: 'long', timeZone: 'UTC' })

  return (
    <Page header={header} title="Tu progreso">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {[[streak, streak === 1 ? 'día seguido' : 'días seguidos'], [<LessonsDone key="l" ids={lessonsOf(lang).map((u) => u.id)} />, 'lecciones terminadas'], [total, `palabras en ${languageName(lang).toLowerCase()}`], [read ?? 0, read === 1 ? 'lectura terminada' : 'lecturas terminadas']].map(([value, name], i) => (
          <li key={i} className="lf-panel"><b className="block text-3xl font-extrabold leading-tight" style={{ color: 'var(--accent)' }}>{value}</b><span className="text-sm" style={{ color: 'var(--muted)' }}>{name}</span></li>
        ))}
      </ul>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="lf-panel">
          <h2 className="text-lg font-extrabold">Esta semana</h2>
          <WeekBars days={Array.from({ length: 7 }, (_, i) => shiftDay(monday, i)).map((d) => ({ day: d, label: label(d), points: points.get(d) ?? 0, future: d > today, today: d === today }))} />
          <p className="mt-4 text-base">{week.length ? `${week.join(', ')}.` : 'Aún no hay actividad esta semana. Una lección ya cuenta.'}</p>
        </section>
        <section className="lf-panel">
          <h2 className="text-lg font-extrabold">Tus palabras</h2>
          {total > 0 ? (
            <>
              <div className="mt-4 flex h-5 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">{states.map(([name, n, color]) => n > 0 && <i key={name} style={{ flex: n, background: color }} />)}</div>
              <dl className="mt-4 flex flex-col gap-2">
                {states.map(([name, n, color]) => (
                  <div key={name} className="flex items-center gap-3 text-base"><span className="h-3 w-3 rounded-full" style={{ background: color }} aria-hidden="true" /><dt className="flex-1">{name}</dt><dd className="font-bold">{n}</dd></div>
                ))}
              </dl>
              <p className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>Una palabra pasa a conocida cuando la recuerdas y su próximo repaso queda a tres semanas o más.</p>
            </>
          ) : <p className="mt-2 text-base" style={{ color: 'var(--muted)' }}>Al terminar una lección, sus palabras aparecen aquí.</p>}
        </section>
        <section className="lf-panel lg:col-span-2">
          <h2 className="text-lg font-extrabold">Últimas doce semanas</h2>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>{active === 1 ? 'Estudiaste 1 día' : `Estudiaste ${active} días`}. Más oscuro, más puntos.</p>
          <ul className="mt-4 grid grid-flow-col grid-rows-7 gap-1 sm:gap-1.5" style={{ gridAutoColumns: 'minmax(0, 1fr)' }} aria-label="Puntos por día">
            {days.map((d) => {
              const n = points.get(d) ?? 0
              return <li key={d} title={`${label(d)}: ${n} puntos`} className="h-5 rounded-[5px] sm:h-6" style={d > today ? { border: '1px dashed var(--line)' } : { background: SHADE[n === 0 ? 0 : n < 15 ? 1 : n < 40 ? 2 : 3] }}><span className="sr-only">{n > 0 && `${label(d)}: ${n} puntos`}</span></li>
            })}
          </ul>
          <div className="mt-2 flex justify-between text-xs" style={{ color: 'var(--muted)' }}><span>{label(first)}</span><span>hoy</span></div>
        </section>
      </div>
    </Page>
  )
}
