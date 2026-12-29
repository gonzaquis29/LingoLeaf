import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { COURSE } from '@/lib/course'
import { courseProfile, myWords } from '@/lib/courseProfile'
import { vocabEntries } from '@/lib/vocabEntries'
import { Page } from '@/components/Layout/Page'
import { UnitLesson } from '@/components/Course/UnitLesson'
import { Exam, type ExamPart } from '@/components/Course/Exam'

type Props = { params: Promise<{ unitId: string }> }
const find = async (params: Props['params']) => {
  const { unitId } = await params
  return COURSE.find((u) => u.id === unitId)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params))?.title }
}

export default async function UnitPage({ params }: Props) {
  const unit = await find(params)
  if (!unit) notFound()
  const { supabase, userId, header, streak } = await courseProfile()

  if (unit.minutes) {
    const parts: ExamPart[] = unit.sections.map((section, n) => ({
      skill: section.kind === 'reading' ? 'Lectura' : 'Escucha',
      title: section.title,
      text: section.kind === 'reading' ? section.text : undefined,
      lines: section.kind === 'reading' ? undefined : section.lines,
      items: section.questions.map((q, i) => ({ ...q, key: `${unit.id}-s${n}-${i}`, language: unit.language })),
    }))
    return (
      <Page header={{ ...header, focus: true }} width="read" back={{ href: '/course', label: 'Curso' }} title={unit.title} subtitle={unit.intro}>
        <Exam id={unit.id} language={unit.language} minutes={unit.minutes} parts={parts} />
      </Page>
    )
  }
  return (
    <Page header={{ ...header, focus: true }}>
      <UnitLesson unit={unit} vocab={vocabEntries(await myWords(supabase, userId, unit.language))} streak={streak} />
    </Page>
  )
}
