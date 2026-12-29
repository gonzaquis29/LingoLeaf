import type { Metadata } from 'next'
import Link from 'next/link'
import { lessonsOf } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { Page } from '@/components/Layout/Page'
import { MatchGame, type Pair } from '@/components/Home/MatchGame'

export const metadata: Metadata = { title: 'Parejas' }

export default async function GamePage() {
  const { supabase, userId, lang, header } = await courseProfile()
  const { data } = await supabase.from('vocabulary').select('word, translation').eq('user_id', userId).eq('language', lang).order('due_date').limit(60)
  const mine: Pair[] = (data ?? []).map((v) => [v.word, v.translation])
  const course: Pair[] = lessonsOf(lang).slice(0, 8).flatMap((u) => u.words.map(([w, m]) => [w, m] as Pair))
  // Significados cortos y sin repetidos, para que cada pareja sea única.
  const seen = new Set<string>()
  const pairs = [...mine, ...course].filter(([w, m]) => {
    if (m.length > 40 || seen.has(w) || seen.has(m)) return false
    seen.add(w).add(m)
    return true
  })
  return (
    <Page header={header} width="read" back={{ href: '/practice', label: 'Practicar' }} title="Parejas" subtitle="Une cada palabra con su significado lo más rápido que puedas.">
      {pairs.length < 6 ? (
        <div className="lf-panel text-center">
          <p className="mb-4">Todavía no hay palabras suficientes para este idioma.</p>
          <Link href="/library" className="lf-btn">Ir a Leer</Link>
        </div>
      ) : <MatchGame language={lang} pairs={pairs.slice(0, 90)} />}
    </Page>
  )
}
