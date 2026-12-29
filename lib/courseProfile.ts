import 'server-only'
import { cache } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { currentStreak, dayIn, startOfDay, userZone } from '@/lib/day'
import { NEW_CARDS_PER_DAY } from '@/lib/limits'
import type { Language } from '@/types'

export interface Profile {
  id: string
  active_lang: Language
  native_language: Language
  learning_languages: Language[]
  streak_days: number | null
  last_active_date: string | null
  onboarding_completed: boolean
}

type Client = Awaited<ReturnType<typeof createClient>>

// migration_v9 puede no estar aplicada todavía: la función falta (PGRST202) y se usa el camino largo.
export const missing = (error: { code?: string } | null) => ['PGRST202', 'PGRST205', '42883', '42P01'].includes(error?.code ?? '')

async function load(supabase: Client, userId: string, start: string): Promise<{ profile: Profile | null; due: number }> {
  const quick = await supabase.rpc('app_session', { p_start: start })
  if (!quick.error) {
    const data = quick.data as { profile: Profile; due: number; fresh: number; started: number } | null
    if (!data) return { profile: null, due: 0 }
    return { profile: data.profile, due: data.due + Math.min(data.fresh, Math.max(0, NEW_CARDS_PER_DAY - data.started)) }
  }
  if (!missing(quick.error)) throw new Error(`Base de datos: ${quick.error.message}`)
  const { data: profile, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle()
  if (error) throw new Error(`Base de datos: ${error.message}`)
  if (!profile?.active_lang) return { profile, due: 0 }
  const mine = () => supabase.from('vocabulary').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('language', profile.active_lang)
  const now = new Date().toISOString()
  const [review, fresh, started] = await Promise.all([
    mine().lte('due_date', now).or('repetitions.gt.0,last_reviewed_at.not.is.null'),
    mine().lte('due_date', now).eq('repetitions', 0).is('last_reviewed_at', null),
    mine().gte('last_reviewed_at', start).lte('repetitions', 1),
  ])
  return { profile, due: (review.count ?? 0) + Math.min(fresh.count ?? 0, Math.max(0, NEW_CARDS_PER_DAY - (started.count ?? 0))) }
}

// Sesión, perfil y repasos pendientes de quien mira la página. Si la base no responde lanza un error
// (pantalla con «Intentar otra vez»): nunca manda a configurar la cuenta de nuevo.
export const courseProfile = cache(async () => {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')
  const zone = await userZone()
  const today = dayIn(zone)
  const start = startOfDay(zone, today)
  const { profile, due } = await load(supabase, userId, start)
  if (!profile?.onboarding_completed || !profile.active_lang) redirect('/onboarding')
  const streak = currentStreak(profile, today)
  return {
    supabase,
    userId,
    profile,
    lang: profile.active_lang,
    today,
    start,
    streak,
    header: { activeLang: profile.active_lang, learningLanguages: profile.learning_languages, streakDays: streak, dueCount: due },
  }
})

export interface MyWord {
  id: string
  word: string
  translation: string
  status: 'new' | 'learning' | 'known'
  repetitions: number
}

// Todas las palabras guardadas en un idioma, aunque pasen de 1000 (tope de filas por consulta de Supabase).
export async function myWords(supabase: Client, userId: string, language: string): Promise<MyWord[]> {
  const quick = await supabase.rpc('my_words', { p_language: language })
  if (!quick.error) return quick.data as MyWord[]
  if (!missing(quick.error)) throw new Error(`Base de datos: ${quick.error.message}`)
  const out: MyWord[] = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase
      .from('vocabulary').select('id, word, translation, status, repetitions')
      .eq('user_id', userId).eq('language', language).order('id').range(from, from + 999)
    if (error) throw new Error(`Base de datos: ${error.message}`)
    out.push(...(data as MyWord[]))
    if (data.length < 1000) return out
  }
}
