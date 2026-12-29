import type { Metadata } from 'next'
import { COURSE } from '@/lib/course'
import { UnitLesson } from '@/components/Course/UnitLesson'

export const metadata: Metadata = { title: 'Prueba una lección', description: 'Una lección completa de francés, sin crear cuenta.' }
export const dynamic = 'force-static'

export default function SamplePage() {
  return <div className="mx-auto w-full max-w-[1320px] px-4 pb-16 pt-5 lg:px-8 lg:pt-7"><UnitLesson unit={COURSE.find((u) => u.id === 'fr-1')!} vocab={{}} sample /></div>
}
