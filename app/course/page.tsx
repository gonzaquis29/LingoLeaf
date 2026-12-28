import Link from 'next/link'
import { COURSE } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { Header } from '@/components/Layout/Header'
import { DoneMark } from '@/components/Course/Done'
import { MistakeCount } from '@/components/Course/Mistakes'
import { CoursePath } from '@/components/Home/Path'

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'B2-C1', 'C1', 'C2', 'HSK1', 'HSK2', 'HSK3']

export default async function CoursePage() {
  const { header } = await courseProfile()
  const mine = COURSE.filter((u) => u.language === header.activeLang)
  const lessons = mine.filter((u) => !u.minutes).sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level))
  const exams = mine.filter((u) => u.minutes)
  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[640px] flex-1 px-4 pb-24 pt-6">
        <h1 className="font-jakarta mb-4 text-[28px] font-extrabold">Tu curso</h1>
        <nav className="mb-7 flex flex-wrap gap-3">
          <Link href="/level" className="lf-btn lf-btn-soft">🎯 Prueba de nivel</Link>
          <Link href="/mistakes" className="lf-btn lf-btn-soft">Mis errores (<MistakeCount language={header.activeLang} />)</Link>
        </nav>
        {mine.length === 0 && <p>Todavía no hay curso para este idioma. Cambia a francés, chino o inglés arriba.</p>}
        <CoursePath language={header.activeLang} lessons={lessons.map((u) => ({ id: u.id, title: u.title, level: u.level, words: u.words.length }))} />
        {exams.length > 0 && (
          <section>
            <h2 className="font-jakarta mb-1 text-lg font-extrabold">Evaluaciones tipo examen</h2>
            <p className="mb-3 text-xs opacity-60">No son material oficial de ningún examen.</p>
            <ul className="flex flex-col gap-3">
              {exams.map((u) => (
                <li key={u.id}>
                  <Link href={`/course/${u.id}`} className="lf-panel lf-card block">
                    <b><DoneMark id={u.id} />⏱ {u.title}</b>
                    <span className="block text-xs opacity-60">{u.level} · {u.minutes} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  )
}
