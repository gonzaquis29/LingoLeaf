import Link from 'next/link'
import { COURSE, type Unit } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { Header } from '@/components/Layout/Header'
import { DoneMark } from '@/components/Course/Done'
import { MistakeCount } from '@/components/Course/Mistakes'
import { COLORS } from '@/lib/theme'

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'B2-C1', 'C1', 'C2', 'HSK1', 'HSK2', 'HSK3']

function List({ units }: { units: Unit[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {units.map((u) => (
        <li key={u.id}>
          <Link href={`/course/${u.id}`} className="block rounded-xl px-4 py-3" style={{ border: '1px solid rgba(20,24,28,0.12)' }}>
            <b className="text-sm"><DoneMark id={u.id} />{u.title}</b>
            <span className="block text-xs" style={{ color: COLORS.muted }}>{u.minutes ? `${u.level} · ${u.minutes} min` : u.intro}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default async function CoursePage() {
  const { header } = await courseProfile()
  const mine = COURSE.filter((u) => u.language === header.activeLang)
  const lessons = mine.filter((u) => !u.minutes)
  const exams = mine.filter((u) => u.minutes)
  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-5 pb-24 pt-8">
        <h1 className="font-jakarta mb-2 text-2xl font-extrabold">Curso</h1>
        <p className="mb-4 text-sm" style={{ color: COLORS.muted }}>Las evaluaciones no son material oficial de ningún examen.</p>
        <nav className="mb-7 flex flex-wrap gap-2 text-sm font-bold">
          <Link href="/today" className="rounded-full px-4 py-2 text-white" style={{ background: COLORS.ink }}>Estudiar hoy</Link>
          <Link href="/level" className="rounded-full px-4 py-2" style={{ background: COLORS.mossSoft }}>Prueba de nivel</Link>
          <Link href="/mistakes" className="rounded-full px-4 py-2" style={{ background: COLORS.mossSoft }}>Mis errores (<MistakeCount language={header.activeLang} />)</Link>
        </nav>
        {mine.length === 0 && <p>Todavía no hay curso para este idioma. Cambia a francés, chino o inglés arriba.</p>}
        {LEVELS.filter((level) => lessons.some((u) => u.level === level)).map((level) => (
          <section key={level} className="mb-7">
            <h2 className="font-jakarta mb-3 text-lg font-bold">{level.replace('HSK', 'HSK ')}</h2>
            <List units={lessons.filter((u) => u.level === level)} />
          </section>
        ))}
        {exams.length > 0 && (
          <section>
            <h2 className="font-jakarta mb-3 text-lg font-bold">Evaluaciones tipo examen</h2>
            <List units={exams} />
          </section>
        )}
      </main>
    </>
  )
}
