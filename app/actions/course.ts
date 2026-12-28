'use server'

import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { touchStreak, today } from '@/lib/streak'

// Si la tabla course_progress todavía no existe (falta migration_v8), todo sigue funcionando
// solo con el navegador.
export async function loadProgress(): Promise<{ userId: string; rows: Record<string, string> } | null> {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) return null
  const { data, error } = await supabase.from('course_progress').select('key, value').eq('user_id', userId)
  if (error) return { userId, rows: {} }
  return { userId, rows: Object.fromEntries(data.map((r) => [r.key, r.value])) }
}

export async function saveProgressKey(key: string, value: string) {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId || !key.startsWith('lf-') || value.length > 200000) return
  await supabase.from('course_progress').upsert({ user_id: userId, key, value, updated_at: new Date().toISOString() }, { onConflict: 'user_id,key' })
}

// Lecciones, simulacros y juegos cuentan para la racha y la meta del día.
export async function recordStudy(points: number) {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) return
  const amount = Math.min(30, Math.max(1, Math.round(points) || 1))
  await touchStreak(supabase, userId)
  const date = today()
  const { data } = await supabase.from('daily_stats').select('words_seen').eq('user_id', userId).eq('date', date).maybeSingle()
  await supabase.from('daily_stats').upsert({ user_id: userId, date, words_seen: (data?.words_seen ?? 0) + amount }, { onConflict: 'user_id,date' })
}
