import Link from 'next/link'
import { notFound } from 'next/navigation'
import { COURSE } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { shuffledOrder } from '@/lib/shuffle'
import { today } from '@/lib/streak'
import { Header } from '@/components/Layout/Header'
import { Practice, type PracticeItem } from '@/components/Course/Practice'

// Punto de control: preguntas mezcladas de tres lecciones.
export default async function CheckPage({ searchParams }: { searchParams: Promise<{ u?: string }> }) {
  const ids = String((await searchParams).u ?? '').split(',').slice(0, 3)
  const units = COURSE.filter((u) => ids.includes(u.id) && !u.minutes)
  if (!units.length) notFound()
  const { header } = await courseProfile()
  const all: PracticeItem[] = units.flatMap((u) =>
    u.grammar.flatMap((g, n) => g.questions.map((q, i) => ({ ...q, key: `${u.id}-g${n}-${i}`, language: u.language, rule: { title: g.title, example: g.examples[0]?.join(' · ') } })))
  )
  const items = shuffledOrder(`${today()}-${ids.join()}`, all.length).slice(0, 8).map((i) => all[i])
  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[560px] flex-1 px-4 pb-24 pt-5">
        <Link href="/course" className="text-sm font-bold" style={{ color: 'var(--accent)' }}>← Curso</Link>
        <h1 className="mb-4 mt-2 text-[26px] font-extrabold">Punto de control</h1>
        <Practice items={items} />
      </main>
    </>
  )
}
