import Link from 'next/link'
import { redirect } from 'next/navigation'
import { currentStreak } from '@/lib/streak'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { Header } from '@/components/Layout/Header'
import { PageBanner } from '@/components/Layout/LanguageBanner'
import { LibraryGrid } from '@/components/Library/LibraryGrid'
import { textWords } from '@/lib/textWords'
import { getDueCount } from '@/lib/dueCount'
import { accentBase, accentStrong, pctInfo } from '@/lib/theme'
import { t, tn, uiLangFromNative } from '@/lib/i18n/t'

export default async function LibraryPage() {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('active_lang, learning_languages, onboarding_completed, streak_days, last_active_date, native_language')
    .eq('id', userId)
    .single()

  if (!profile?.onboarding_completed || !profile.active_lang) redirect('/onboarding')
  const activeLang = profile.active_lang
  const uiLang = uiLangFromNative(profile.native_language)

  // Tres consultas independientes entre sí — en paralelo, no una tras otra.
  const [{ data: texts }, { data: knownRows }, dueCount, { count: savedCount }] = await Promise.all([
    supabase
      .from('texts')
      .select('id, title, content, level, word_count, cover_url, owner_id')
      .eq('language', activeLang)
      .order('created_at', { ascending: true }),
    supabase.from('vocabulary').select('word').eq('user_id', userId).eq('language', activeLang).eq('status', 'known'),
    getDueCount(supabase, userId, activeLang),
    supabase.from('vocabulary').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('language', activeLang),
  ])
  const knownSet = new Set(knownRows?.map((w) => w.word.toLowerCase()))
  const [{ data: studyRows }, { data: progressRows }] = await Promise.all([
    supabase.from('vocabulary').select('word').eq('user_id', userId).eq('language', activeLang).neq('status', 'known'),
    supabase.from('reading_progress').select('text_id, progress_pct, completed').eq('user_id', userId).order('last_read_at', { ascending: false }),
  ])
  const studySet = new Set(studyRows?.map((w) => w.word.toLowerCase()))
  const progress = new Map(progressRows?.map((p) => [p.text_id, p]))
  const resumeId = progressRows?.find((p) => !p.completed && texts?.some((x) => x.id === p.text_id))?.text_id
  const resume = texts?.find((x) => x.id === resumeId)

  const accent = accentBase(activeLang)
  const accentStrongColor = accentStrong(activeLang)

  return (
    <>
      <Header
        activeLang={activeLang}
        learningLanguages={profile.learning_languages}
        streakDays={currentStreak(profile)}
        dueCount={dueCount}
      />
      <main className="mx-auto w-full max-w-[1180px] flex-1 pb-20">
        <PageBanner
          language={activeLang}
          uiLang={uiLang}
          title={t('library_title', uiLang)}
          stats={[
            { icon: 'book', text: tn('stat_texts', texts?.length ?? 0, uiLang) },
            { icon: 'bookmark', text: tn('stat_saved', savedCount ?? 0, uiLang), href: '/vocabulary' },
            dueCount > 0
              ? { icon: 'repeat', text: tn('stat_due', dueCount, uiLang), href: '/review' }
              : { icon: 'check', text: t('stat_due_zero', uiLang) },
          ]}
        />

        <nav className="mb-5 flex flex-wrap gap-3 px-5 sm:px-8">
          <Link href="/add" className="lf-btn">+ Agregar texto</Link>
          <Link href="/videos" className="lf-btn lf-btn-soft">Videos</Link>
        </nav>

        {resume && (
          <p className="mb-4 px-5 sm:px-8">
            <Link href={`/reader/${resume.id}`} className="font-semibold underline" style={{ color: accentStrongColor }}>
              {t('library_continue', uiLang)}: {resume.title}
            </Link>
          </p>
        )}

        <LibraryGrid
          texts={(texts ?? []).map((text) => {
            const uniqueWords = textWords(text.id, text.content, activeLang)
            const knownCount = [...uniqueWords].filter((w) => knownSet.has(w)).length
            const knownPct = uniqueWords.size ? Math.round((knownCount / uniqueWords.size) * 100) : 0
            const info = pctInfo(knownPct)
            const studyCount = [...uniqueWords].filter((w) => studySet.has(w)).length
            const studyPct = uniqueWords.size ? Math.round((studyCount / uniqueWords.size) * 100) : 0
            const read = progress.get(text.id)
            return {
              id: text.id,
              title: text.title,
              level: text.level,
              word_count: text.word_count,
              cover_url: text.cover_url,
              own: text.owner_id === userId,
              knownPct,
              // Sin palabras conocidas todavía no hay dato de dificultad: decirlo en neutro, no en rojo.
              pctLabel: [
                read?.completed ? `✓ ${t('library_read_done', uiLang)}` : null,
                knownCount + studyCount === 0
                  ? t('pct_new', uiLang)
                  : `${knownPct}% ${t('library_known', uiLang)} · ${studyPct}% ${t('library_learning', uiLang)} · ${t(info.labelKey, uiLang)}`,
              ].filter(Boolean).join(' · '),
            }
          })}
          language={activeLang}
          accent={accent}
          accentStrongColor={accentStrongColor}
        />
      </main>
    </>
  )
}
