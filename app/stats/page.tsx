import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { getDueCount } from '@/lib/dueCount'
import { currentStreak, today } from '@/lib/streak'
import { DAILY_REVIEW_GOAL } from '@/lib/limits'
import { t, uiLangFromNative } from '@/lib/i18n/t'
import { Header } from '@/components/Layout/Header'

export default async function StatsPage() {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('active_lang, learning_languages, onboarding_completed, streak_days, last_active_date, native_language')
    .eq('id', userId)
    .single()
  if (!profile?.onboarding_completed || !profile.active_lang) redirect('/onboarding')
  const lang = profile.active_lang
  const uiLang = uiLangFromNative(profile.native_language)

  const count = () => supabase.from('vocabulary').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('language', lang)
  const days = Array.from({ length: 7 }, (_, i) => new Date(Date.parse(today()) - (6 - i) * 86400000).toISOString().slice(0, 10))
  const [known, learning, fresh, week, { data: history }, { count: read }, dueCount] = await Promise.all([
    count().eq('status', 'known'),
    count().eq('status', 'learning'),
    count().eq('status', 'new'),
    count().gte('created_at', `${days[0]}T00:00:00-05:00`),
    supabase.from('daily_stats').select('date, words_seen').eq('user_id', userId).gte('date', days[0]),
    supabase.from('reading_progress').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('completed', true),
    getDueCount(supabase, userId, lang),
  ])
  const reviews = days.map((date) => history?.find((h) => h.date === date)?.words_seen ?? 0)
  const max = Math.max(DAILY_REVIEW_GOAL, ...reviews)

  return (
    <>
      <Header activeLang={lang} learningLanguages={profile.learning_languages} streakDays={currentStreak(profile)} dueCount={dueCount} />
      <main className="mx-auto w-full max-w-[640px] flex-1 px-5 pb-24 pt-8">
        <h1 className="font-jakarta mb-6 text-2xl font-extrabold">{t('nav_stats', uiLang)}</h1>
        <p className="mb-2 font-semibold">
          {t('stats_goal', uiLang, { n: reviews[6], goal: DAILY_REVIEW_GOAL })}
        </p>
        <progress className="mb-8 w-full" value={Math.min(reviews[6], DAILY_REVIEW_GOAL)} max={DAILY_REVIEW_GOAL} />
        <dl className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {([
            ['stats_known', known.count],
            ['stats_learning', learning.count],
            ['stats_new', fresh.count],
            ['stats_week', week.count],
            ['stats_read', read],
            ['stats_streak', currentStreak(profile)],
          ] as const).map(([key, value]) => (
            <div key={key} className="rounded-2xl p-4" style={{ border: '1px solid rgba(20,24,28,0.12)' }}>
              <dt className="text-sm">{t(key, uiLang)}</dt>
              <dd className="font-jakarta text-3xl font-extrabold">{value ?? 0}</dd>
            </div>
          ))}
        </dl>
        <h2 className="font-jakarta mb-3 font-bold">{t('stats_reviews', uiLang)}</h2>
        <ul className="flex h-40 items-end gap-2">
          {days.map((date, i) => (
            <li key={date} className="flex h-full flex-1 flex-col items-center justify-end text-xs">
              <span>{reviews[i]}</span>
              <span className="w-full rounded-t" style={{ height: `${(reviews[i] / max) * 75}%`, background: '#14181C' }} />
              <span>{date.slice(8)}</span>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
