import Link from 'next/link'
import { COURSE } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { shuffledOrder } from '@/lib/shuffle'
import { Header } from '@/components/Layout/Header'
import { LevelTest, type Stage } from '@/components/Course/LevelTest'

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'HSK1', 'HSK2', 'HSK3']

export default async function LevelPage() {
  const { header } = await courseProfile()
  const language = header.activeLang
  const lessons = COURSE.filter((u) => u.language === language && !u.minutes)
  const stages: Stage[] = LEVELS.flatMap((level) => {
    const all = lessons
      .filter((u) => u.level === level)
      .flatMap((u) => u.grammar.flatMap((g, n) => g.questions.map((q, i) => ({ ...q, key: `${u.id}-g${n}-${i}`, language }))))
    const items = shuffledOrder(`level-${level}`, all.length).slice(0, 4).map((i) => all[i])
    return items.length ? [{ level, items }] : []
  })
  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[640px] flex-1 px-5 pb-24 pt-8">
        <Link href="/course" className="text-sm underline">← Curso</Link>
        <h1 className="font-jakarta mb-2 mt-4 text-2xl font-extrabold">Prueba de nivel</h1>
        {stages.length > 1 ? (
          <LevelTest language={language} stages={stages} />
        ) : (
          <p>Para este idioma por ahora solo hay el nivel inicial, así que no hace falta la prueba: empieza por la primera lección.</p>
        )}
      </main>
    </>
  )
}
