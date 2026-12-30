import type { Metadata } from 'next'
import Link from 'next/link'
import { limitNewCards, newPerDay, sessionSize } from '@/lib/limits'
import { lookup } from '@/lib/dictionary'
import { courseProfile } from '@/lib/courseProfile'
import { lessonsOf } from '@/lib/course'
import { genderOf } from '@/lib/gender'
import { grammarItems, ruleOf, type Item } from '@/lib/practice'
import { shuffledOrder } from '@/lib/shuffle'
import { Page } from '@/components/Layout/Page'
import { ReviewSession } from '@/components/Review/ReviewSession'
import { t } from '@/lib/i18n/t'

export const metadata: Metadata = { title: 'Repaso' }

const RULES = 8

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  const { all } = await searchParams
  const { supabase, userId, lang, goal, started, rules, today, header } = await courseProfile()
  const { data: due, error } = await supabase
    .from('vocabulary')
    .select('id, word, translation, context, ease_factor, interval_days, repetitions, last_reviewed_at')
    .eq('user_id', userId).eq('language', lang)
    .lte('due_date', new Date().toISOString())
    .order('due_date', { ascending: true })
    .limit(500)
  if (error) throw new Error(`Base de datos: ${error.message}`)
  const allowed = all ? due : limitNewCards(due, started, newPerDay(goal))
  const waiting = due.length - allowed.length
  // Una sesión de tamaño razonable; lo que sobra queda para otra, sin perderse.
  const cards = allowed.slice(0, sessionSize(goal))
  const full = await Promise.all(cards.map(async (c) => ({ ...c, gender: genderOf(c.word, lang), pinyin: lang === 'zh' ? (await lookup(c.word, 'zh'))?.pinyin : undefined })))

  // Un punto de gramática vuelve con una pregunta que cambia cada día.
  const bank = new Map<string, Item[]>()
  for (const item of lessonsOf(lang).flatMap(grammarItems)) bank.set(ruleOf(item.key)!, [...(bank.get(ruleOf(item.key)!) ?? []), item])
  const grammar = rules.flatMap((id) => {
    const list = bank.get(id)
    return list ? [list[shuffledOrder(`${today}-${id}`, list.length)[0]]] : []
  })
  const more = allowed.length - cards.length + Math.max(0, grammar.length - RULES)

  return (
    <Page header={header} width="list" back={{ href: '/practice', label: 'Practicar' }} title="Repaso">
      {waiting > 0 && !more && (
        <p className="mb-4 text-sm">
          {waiting === 1 ? t('review_waiting_one') : t('review_waiting', { n: waiting })}{' '}
          <Link href="/review?all=1" className="font-bold underline">{t('review_all')}</Link>
        </p>
      )}
      <ReviewSession key={`${lang}-${all ?? ''}`} cards={full} rules={grammar.slice(0, RULES)} language={lang} more={more} />
    </Page>
  )
}
