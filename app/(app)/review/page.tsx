import type { Metadata } from 'next'
import Link from 'next/link'
import { limitNewCards } from '@/lib/limits'
import { lookup } from '@/lib/dictionary'
import { courseProfile } from '@/lib/courseProfile'
import { genderOf } from '@/lib/gender'
import { Page } from '@/components/Layout/Page'
import { ReviewSession } from '@/components/Review/ReviewSession'
import { t } from '@/lib/i18n/t'

export const metadata: Metadata = { title: 'Repaso' }

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  const { all } = await searchParams
  const { supabase, userId, lang, start, header } = await courseProfile()
  const [{ data: due, error }, { count: startedToday }] = await Promise.all([
    supabase
      .from('vocabulary')
      .select('id, word, translation, context, ease_factor, interval_days, repetitions, last_reviewed_at')
      .eq('user_id', userId).eq('language', lang)
      .lte('due_date', new Date().toISOString())
      .order('due_date', { ascending: true })
      .limit(500),
    // Tope diario de tarjetas nuevas: las ya estrenadas hoy se descuentan.
    supabase.from('vocabulary').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('language', lang).gte('last_reviewed_at', start).lte('repetitions', 1),
  ])
  if (error) throw new Error(`Base de datos: ${error.message}`)
  const cards = all ? due : limitNewCards(due, startedToday ?? 0)
  const waiting = due.length - cards.length
  const full = await Promise.all(cards.map(async (c) => ({ ...c, gender: genderOf(c.word, lang), pinyin: lang === 'zh' ? (await lookup(c.word, 'zh'))?.pinyin : undefined })))

  return (
    <Page header={{ ...header, dueCount: cards.length }} width="list" back={{ href: '/practice', label: 'Practicar' }} title="Repaso">
      {waiting > 0 && (
        <p className="mb-4 text-sm">
          {waiting === 1 ? t('review_waiting_one') : t('review_waiting', { n: waiting })}{' '}
          <Link href="/review?all=1" className="font-bold underline">{t('review_all')}</Link>
        </p>
      )}
      <ReviewSession key={`${lang}-${all ?? ''}`} cards={full} language={lang} />
    </Page>
  )
}
