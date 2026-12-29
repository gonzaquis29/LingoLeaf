import type { Metadata } from 'next'
import { courseProfile } from '@/lib/courseProfile'
import { Page } from '@/components/Layout/Page'
import { AddContentTabs } from '@/components/Add/AddContentTabs'
import { t } from '@/lib/i18n/t'

export const metadata: Metadata = { title: 'Agregar texto' }

export default async function AddPage() {
  const { header, lang } = await courseProfile()
  return (
    <Page header={header} width="list" back={{ href: '/library', label: 'Leer' }} title={t('add_title')} subtitle={t('add_subtitle')}>
      <AddContentTabs activeLang={lang} />
    </Page>
  )
}
