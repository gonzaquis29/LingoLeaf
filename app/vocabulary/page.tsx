import { redirect } from 'next/navigation'
import { lookup } from '@/lib/dictionary'
import { currentStreak } from '@/lib/streak'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { Header } from '@/components/Layout/Header'
import { PageBanner } from '@/components/Layout/LanguageBanner'
import { VocabList } from '@/components/Vocabulary/VocabList'
import { getDueCount } from '@/lib/dueCount'
import { t, tn, uiLangFromNative } from '@/lib/i18n/t'

export default async function VocabularyPage() {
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

  const [{ data: words }, dueCount] = await Promise.all([
    supabase
      .from('vocabulary')
      .select('id, word, translation, context, language, status, repetitions, due_date, created_at')
      .eq('user_id', userId)
      .eq('language', profile.active_lang)
      .order('created_at', { ascending: false }),
    getDueCount(supabase, userId, profile.active_lang),
  ])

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
          title={t('vocab_title', uiLang)}
          stats={[
            { icon: 'bookmark', text: tn('stat_words', words?.length ?? 0, uiLang) },
            { icon: 'sprout', text: tn('reader_stat_new', words?.filter((w) => w.status === 'new').length ?? 0, uiLang) },
            { icon: 'trending', text: tn('reader_stat_learning', words?.filter((w) => w.status === 'learning').length ?? 0, uiLang) },
            { icon: 'check', text: tn('reader_stat_known', words?.filter((w) => w.status === 'known').length ?? 0, uiLang) },
          ]}
        />
        <div className="mx-auto w-full max-w-[860px] px-5 sm:px-8">
          <VocabList words={await Promise.all((words ?? []).map(async (w) => (w.language === 'zh' ? { ...w, pinyin: (await lookup(w.word, 'zh'))?.pinyin } : w)))} language={profile.active_lang} />
        </div>
      </main>
    </>
  )
}
