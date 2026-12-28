import Link from 'next/link'
import { redirect } from 'next/navigation'
import { lookup } from '@/lib/dictionary'
import { search } from '@/lib/dictionary/search'
import { AddButton } from '@/components/Dictionary/AddButton'
import { ListenButton } from '@/components/Audio/ListenButton'
import { languageName } from '@/lib/languages'
import { currentStreak } from '@/lib/streak'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { Header } from '@/components/Layout/Header'
import { PageBanner } from '@/components/Layout/LanguageBanner'
import { VocabList } from '@/components/Vocabulary/VocabList'
import { getDueCount } from '@/lib/dueCount'
import { t, tn, uiLangFromNative } from '@/lib/i18n/t'

export default async function WordsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = String((await searchParams).q ?? '').trim().slice(0, 40)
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

  const lang = profile.active_lang
  const plain = (x: string) => x.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  const mine = q ? (words ?? []).filter((w) => plain(w.word).includes(plain(q)) || plain(w.translation).includes(plain(q))) : []
  const hits = q ? await search(q, lang) : []
  const rows = await Promise.all((words ?? []).map(async (w) => (w.language === 'zh' ? { ...w, pinyin: (await lookup(w.word, 'zh'))?.pinyin } : w)))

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
          title={t('nav_words', uiLang)}
          stats={[
            { icon: 'bookmark', text: tn('stat_words', words?.length ?? 0, uiLang) },
            { icon: 'sprout', text: tn('reader_stat_new', words?.filter((w) => w.status === 'new').length ?? 0, uiLang) },
            { icon: 'trending', text: tn('reader_stat_learning', words?.filter((w) => w.status === 'learning').length ?? 0, uiLang) },
            { icon: 'check', text: tn('reader_stat_known', words?.filter((w) => w.status === 'known').length ?? 0, uiLang) },
          ]}
        />
        <div className="mx-auto w-full max-w-[860px] px-5 sm:px-8">
          <form className="mb-6 flex gap-3" action="/vocabulary">
            <input name="q" defaultValue={q} key={q} aria-label="Buscar palabra" placeholder={lang === 'zh' ? 'Caracteres, pinyin o inglés' : `En ${languageName(lang, 'es').toLowerCase()} o en español`} autoComplete="off" autoCapitalize="off" className="lf-option min-w-0 flex-1 px-4 py-3 text-lg" />
            <button type="submit" className="lf-btn">Buscar</button>
          </form>
          {q ? (
            <>
              <Link href="/vocabulary" className="text-sm font-bold underline" style={{ color: 'var(--accent)' }}>← Todas mis palabras</Link>
              {mine.length > 0 && (
                <section className="mt-4">
                  <h2 className="mb-2 text-lg font-extrabold">En tus palabras</h2>
                  <ul className="flex flex-col gap-2">
                    {mine.map((w) => (
                      <li key={w.id} className="lf-panel flex items-center justify-between gap-3">
                        <div className="min-w-0"><b className="text-lg">{w.word}</b><p className="text-sm" style={{ color: 'var(--muted)' }}>{w.translation}</p></div>
                        <ListenButton word={w.word} language={lang} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              <section className="mt-6">
                <h2 className="mb-2 text-lg font-extrabold">Diccionario</h2>
                {hits.length === 0 && <p>No encontré «{q}». Prueba con otra forma de escribirla.</p>}
                <ul className="flex flex-col gap-3">
                  {hits.map((h, i) => (
                    <li key={`${h.word}-${i}`} className="lf-panel flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xl font-extrabold">{h.word} {h.pinyin && <i className="text-base font-medium">{h.pinyin}</i>}</p>
                        <p className="text-sm opacity-75">{h.meaning}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <ListenButton word={h.word} language={lang} />
                        <AddButton key={h.word} word={h.word} meaning={h.meaning} language={lang} />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          ) : (
            <VocabList key={lang} words={rows} language={lang} />
          )}
        </div>
      </main>
    </>
  )
}
