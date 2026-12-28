import Link from 'next/link'
import { redirect } from 'next/navigation'
import { limitNewCards } from '@/lib/limits'
import { startOfToday } from '@/lib/streak'
import { lookup } from '@/lib/dictionary'
import { currentStreak } from '@/lib/streak'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { Header } from '@/components/Layout/Header'
import { PageBanner } from '@/components/Layout/LanguageBanner'
import { ReviewSession } from '@/components/Review/ReviewSession'
import { t, tn, uiLangFromNative } from '@/lib/i18n/t'

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  const { all } = await searchParams
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('active_lang, learning_languages, onboarding_completed, streak_days, last_active_date, native_language')
    .eq('id', userId)
    .single()
  if (!profile?.onboarding_completed || !profile.active_lang) redirect('/onboarding')
  const uiLang = uiLangFromNative(profile.native_language)

  const { data: due } = await supabase
    .from('vocabulary')
    .select('id, word, translation, context, ease_factor, interval_days, repetitions, last_reviewed_at')
    .eq('user_id', userId)
    .eq('language', profile.active_lang)
    .lte('due_date', new Date().toISOString())
    .order('due_date', { ascending: true })

  // Tope diario de tarjetas nuevas: las ya estrenadas hoy se descuentan.
  const { count: startedToday } = await supabase
    .from('vocabulary')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('language', profile.active_lang)
    .gte('last_reviewed_at', startOfToday())
    .lte('repetitions', 1)
  const cards = all ? (due ?? []) : limitNewCards(due ?? [], startedToday ?? 0)
  const waiting = (due?.length ?? 0) - cards.length

  return (
    <>
      <Header
        activeLang={profile.active_lang}
        learningLanguages={profile.learning_languages}
        streakDays={currentStreak(profile)}
        dueCount={cards.length}
      />
      <main className="mx-auto w-full max-w-[1180px] flex-1 pb-20">
        <PageBanner
          language={profile.active_lang}
          uiLang={uiLang}
          title={t('review_eyebrow', uiLang)}
          stats={[
            (cards?.length ?? 0) > 0
              ? { icon: 'repeat', text: tn('stat_due', cards?.length ?? 0, uiLang) }
              : { icon: 'check', text: t('stat_due_zero', uiLang) },
            { icon: 'flame', text: tn('stat_streak', currentStreak(profile), uiLang) },
          ]}
        />
        <div className="mx-auto w-full max-w-[1000px] px-5 sm:px-8">
          {waiting > 0 && (
            <p className="mb-4 text-center text-sm">
              {waiting === 1 ? t('review_waiting_one', uiLang) : t('review_waiting', uiLang, { n: waiting })}{' '}
              <Link href="/review?all=1" className="underline">
                {t('review_all', uiLang)}
              </Link>
            </p>
          )}
          <ReviewSession key={`${profile.active_lang}-${all ?? ''}`} cards={await Promise.all(cards.map(async (c) => (profile.active_lang === 'zh' ? { ...c, pinyin: (await lookup(c.word, 'zh'))?.pinyin } : c)))} language={profile.active_lang} />
        </div>
      </main>
    </>
  )
}
