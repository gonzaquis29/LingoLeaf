import { redirect } from 'next/navigation'
import { currentStreak } from '@/lib/streak'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { Header } from '@/components/Layout/Header'
import { ProfileLanguages } from '@/components/Profile/ProfileLanguages'
import { PageBanner } from '@/components/Layout/LanguageBanner'
import { getDueCount } from '@/lib/dueCount'
import { t, tn, uiLangFromNative } from '@/lib/i18n/t'

export default async function ProfilePage() {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('native_language, learning_languages, active_lang, onboarding_completed, streak_days, last_active_date')
    .eq('id', userId)
    .single()
  if (!profile?.onboarding_completed || !profile.active_lang) redirect('/onboarding')
  const uiLang = uiLangFromNative(profile.native_language)

  const dueCount = await getDueCount(supabase, userId, profile.active_lang)

  return (
    <>
      <Header
        activeLang={profile.active_lang}
        learningLanguages={profile.learning_languages}
        streakDays={currentStreak(profile)}
        dueCount={dueCount}
      />
      <main className="mx-auto w-full max-w-[1180px] flex-1 pb-20">
        <PageBanner
          language={profile.active_lang}
          uiLang={uiLang}
          title={t('nav_profile', uiLang)}
          stats={[
            { icon: 'flame', text: tn('stat_streak', currentStreak(profile), uiLang) },
            { icon: 'globe', text: tn('stat_languages', profile.learning_languages.length, uiLang) },
          ]}
        />
        <div className="mx-auto w-full max-w-[640px] px-5 sm:px-8">
          <ProfileLanguages
            nativeLanguage={profile.native_language}
            learningLanguages={profile.learning_languages}
            activeLang={profile.active_lang}
          />
        </div>
      </main>
    </>
  )
}
