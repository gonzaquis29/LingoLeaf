import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { COURSE } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { grammarItems, wordItems } from '@/lib/practice'
import { shuffledOrder } from '@/lib/shuffle'
import { Page } from '@/components/Layout/Page'
import { Practice } from '@/components/Course/Practice'

export const metadata: Metadata = { title: 'Punto de control' }

// Preguntas mezcladas de tres lecciones, distintas cada día.
export default async function CheckPage({ searchParams }: { searchParams: Promise<{ u?: string }> }) {
  const ids = String((await searchParams).u ?? '').split(',').slice(0, 3)
  const units = COURSE.filter((u) => ids.includes(u.id) && !u.minutes)
  if (!units.length) notFound()
  const { header, today } = await courseProfile()
  const tanda = (n: number) => {
    const all = units.flatMap((u) => [...grammarItems(u), ...wordItems(u, {}, `${u.id}-${today}-${n}`).filter((i) => !i.typed || u.language !== 'zh')])
    return shuffledOrder(`${today}-${ids.join()}-${n}`, all.length).slice(0, 12).map((i) => all[i])
  }
  return (
    <Page header={header} width="read" back={{ href: '/course', label: 'Curso' }} title="Punto de control">
      <Practice rounds={[tanda(0), tanda(1), tanda(2)]} />
    </Page>
  )
}
