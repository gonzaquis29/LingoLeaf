import Link from 'next/link'
import { COURSE } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { listeningItems } from '@/lib/practice'
import { Header } from '@/components/Layout/Header'
import { TodayLesson } from '@/components/Course/TodayLesson'
import { MistakeCount } from '@/components/Course/Mistakes'
import { ItemQuiz } from '@/components/Course/Items'

export default async function TodayPage() {
  const { header } = await courseProfile()
  const language = header.activeLang
  const lessons = COURSE.filter((u) => u.language === language && !u.minutes)
  // Cambia cada día (hora de Lima) y es igual durante todo el día.
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' }).format(new Date())
  const listening = listeningItems(language, lessons.flatMap((u) => u.real ?? []), `${day}-${language}`, 5)
  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[640px] flex-1 px-5 pb-24 pt-8">
        <Link href="/course" className="text-sm underline">← Curso</Link>
        <h1 className="font-jakarta mb-1 mt-4 text-2xl font-extrabold">Estudiar hoy</h1>
        <p className="mb-6 text-sm">Unos 15 minutos, en este orden.</p>

        <h2 className="font-jakarta mb-1 font-bold">1. Repaso (5 min)</h2>
        <p className="mb-6 text-sm">
          <Link href="/review" className="font-bold underline">{header.dueCount ?? 0} tarjetas pendientes</Link> ·{' '}
          <Link href="/mistakes" className="font-bold underline"><MistakeCount language={language} /> errores por corregir</Link>
        </p>

        <h2 className="font-jakarta mb-1 font-bold">2. Lección (7 min)</h2>
        <div className="mb-6 text-sm">
          <TodayLesson language={language} lessons={lessons.map(({ id, title, level }) => ({ id, title, level }))} />
        </div>

        <h2 className="font-jakarta mb-1 font-bold">3. Escucha (3 min)</h2>
        {listening.length ? <ItemQuiz items={listening} /> : <p className="text-sm">Todavía no hay grabaciones para este idioma.</p>}
      </main>
    </>
  )
}
