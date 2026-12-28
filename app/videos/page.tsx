import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { getDueCount } from '@/lib/dueCount'
import { currentStreak } from '@/lib/streak'
import { channelVideos } from '@/lib/videos'
import { t, uiLangFromNative } from '@/lib/i18n/t'
import { Header } from '@/components/Layout/Header'
import { VideoBoard } from '@/components/Videos/VideoBoard'

export default async function VideosPage() {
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
  const [channels, dueCount] = await Promise.all([channelVideos(lang), getDueCount(supabase, userId, lang)])

  return (
    <>
      <Header activeLang={lang} learningLanguages={profile.learning_languages} streakDays={currentStreak(profile)} dueCount={dueCount} />
      <main className="mx-auto w-full max-w-[900px] flex-1 px-5 pb-24 pt-8">
        <h1 className="font-jakarta mb-6 text-2xl font-extrabold">{t('nav_videos', uiLang)}</h1>
        <VideoBoard key={lang} language={lang} channels={channels} />
      </main>
    </>
  )
}
