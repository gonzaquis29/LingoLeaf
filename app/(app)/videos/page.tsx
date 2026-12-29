import type { Metadata } from 'next'
import { courseProfile } from '@/lib/courseProfile'
import { channelVideos } from '@/lib/videos'
import { Page } from '@/components/Layout/Page'
import { VideoBoard } from '@/components/Videos/VideoBoard'
import { t } from '@/lib/i18n/t'

export const metadata: Metadata = { title: 'Videos' }

export default async function VideosPage() {
  const { header, lang } = await courseProfile()
  const channels = await channelVideos(lang)
  return (
    <Page header={header} back={{ href: '/library', label: 'Leer' }} title={t('nav_videos')} subtitle="Videos de YouTube de canales para estudiantes. Se ven aquí, con subtítulos si el video los trae.">
      <VideoBoard key={lang} language={lang} channels={channels} />
    </Page>
  )
}
