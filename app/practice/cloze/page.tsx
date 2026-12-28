import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { getDueCount } from '@/lib/dueCount'
import { currentStreak } from '@/lib/streak'
import { tokenizeText } from '@/lib/tokenize'
import { blank } from '@/lib/cloze'
import { lookup } from '@/lib/dictionary'
import { t, uiLangFromNative } from '@/lib/i18n/t'
import { Header } from '@/components/Layout/Header'
import { ClozeSession } from '@/components/Practice/ClozeSession'

const ROUND = 10

function shuffle<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

export default async function PracticePage() {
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

  const [{ data: words }, { data: texts }, dueCount] = await Promise.all([
    supabase.from('vocabulary').select('word, translation, context').eq('user_id', userId).eq('language', lang),
    supabase.from('texts').select('content').eq('language', lang),
    getDueCount(supabase, userId, lang),
  ])

  const sentences = (texts ?? []).flatMap((x) => tokenizeText(x.content, lang).sentences)
  const chosen = shuffle(words ?? [])
    .flatMap((w) => {
      // Mejor una frase distinta de la que se guardó: así se reconoce la palabra, no la frase.
      const matches = shuffle(sentences.filter((s) => blank(s, w.word)))
      const sentence = matches.find((s) => s !== w.context) ?? matches[0] ?? w.context
      const hidden = sentence ? blank(sentence, w.word) : null
      if (!sentence || !hidden) return []
      return [{ word: w.word, translation: w.translation, sentence, hidden }]
    })
    .slice(0, ROUND)
  const items = await Promise.all(chosen.map(async (w) => ({ ...w, pinyin: lang === 'zh' ? (await lookup(w.word, 'zh'))?.pinyin : undefined })))

  return (
    <>
      <Header activeLang={lang} learningLanguages={profile.learning_languages} streakDays={currentStreak(profile)} dueCount={dueCount} />
      <main className="mx-auto w-full max-w-[640px] flex-1 px-5 pb-20 pt-8">
        <Link href="/practice" className="text-sm underline">← Practicar</Link>
        <h1 className="font-jakarta mb-6 mt-3 text-2xl font-extrabold">Completar frases</h1>
        {items.length === 0 ? (
          <div className="lf-panel text-center">
            <p className="mb-4">{t('practice_empty', uiLang)}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/library" className="lf-btn">Ir a Leer</Link>
              <Link href="/course" className="lf-btn lf-btn-soft">Ir al curso</Link>
            </div>
          </div>
        ) : <ClozeSession items={items} language={lang} />}
      </main>
    </>
  )
}
