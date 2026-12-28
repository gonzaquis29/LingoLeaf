import { COURSE } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { Header } from '@/components/Layout/Header'
import { MatchGame, type Pair } from '@/components/Home/MatchGame'

export default async function GamePage() {
  const { supabase, userId, header } = await courseProfile()
  const language = header.activeLang
  const { data } = await supabase.from('vocabulary').select('word, translation').eq('user_id', userId).eq('language', language).order('due_date').limit(60)
  const mine: Pair[] = (data ?? []).map((v) => [v.word, v.translation])
  const course: Pair[] = COURSE.filter((u) => u.language === language).slice(0, 8).flatMap((u) => u.words.map(([w, m]) => [w, m] as Pair))
  // Significados cortos y sin repetidos, para que cada pareja sea única.
  const seen = new Set<string>()
  const pairs = [...mine, ...course].filter(([w, m]) => {
    if (m.length > 40 || seen.has(w) || seen.has(m)) return false
    seen.add(w).add(m)
    return true
  })
  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[560px] flex-1 px-4 pb-24 pt-6">
        <h1 className="font-jakarta text-[28px] font-extrabold">Parejas</h1>
        <p className="mb-5 text-sm opacity-70">Une cada palabra con su significado lo más rápido que puedas.</p>
        {pairs.length < 6 ? (
          <div className="lf-panel text-center">
            <p className="mb-4">Todavía no hay palabras suficientes para este idioma.</p>
            <a href="/library" className="lf-btn">Ir a Leer</a>
          </div>
        ) : <MatchGame language={language} pairs={pairs.slice(0, 90)} />}
      </main>
    </>
  )
}
