import type { Metadata } from 'next'
import { lessonsOf } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { levelLabel, levelStep } from '@/lib/languages'
import { grammarItems, heardItems, wordItems } from '@/lib/practice'
import { shuffledOrder } from '@/lib/shuffle'
import { Page } from '@/components/Layout/Page'
import { LevelTest, type Stage } from '@/components/Course/LevelTest'

export const metadata: Metadata = { title: 'Prueba de nivel' }

export default async function LevelPage() {
  const { header, lang } = await courseProfile()
  const lessons = lessonsOf(lang)
  // Diez por nivel: cinco de gramática, tres de vocabulario y dos de escucha.
  const stages: Stage[] = [...new Set(lessons.map((u) => u.level))]
    .sort((a, b) => levelStep(a) - levelStep(b))
    .map((level) => {
      const units = lessons.filter((u) => u.level === level)
      const some = <T,>(kind: string, list: T[], n: number) => shuffledOrder(`${lang}-${level}-${kind}`, list.length).slice(0, n).map((i) => list[i])
      return {
        level,
        name: levelLabel(level, lang),
        first: units[0].id,
        items: [
          ...some('gram', units.flatMap(grammarItems), 5),
          ...some('pal', units.flatMap((u) => wordItems(u).filter((i) => /-(sig|pal)-/.test(i.key))), 3),
          ...heardItems(units, `nivel-${level}`, 2),
        ],
      }
    })
  return (
    <Page header={header} width="read" back={{ href: '/course', label: 'Curso' }} title="Prueba de nivel" subtitle="Empieza fácil y sube mientras aciertes. Puedes dejar en blanco lo que no sepas.">
      <LevelTest language={lang} stages={stages} />
    </Page>
  )
}
