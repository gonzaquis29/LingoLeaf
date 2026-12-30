import type { Metadata } from 'next'
import { courseProfile } from '@/lib/courseProfile'
import { Page } from '@/components/Layout/Page'
import { Mistakes } from '@/components/Course/Mistakes'

export const metadata: Metadata = { title: 'Mis errores' }

export default async function MistakesPage() {
  const { header, lang } = await courseProfile()
  return (
    <Page header={header} width="list" back={{ href: '/practice', label: 'Practicar' }} title="Mis errores">
      <Mistakes language={lang} />
    </Page>
  )
}
