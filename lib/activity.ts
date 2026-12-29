import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { missing } from '@/lib/courseProfile'
import { shiftDay } from '@/lib/streak'

export type Activity = 'review' | 'lesson' | 'exam' | 'reading' | 'game' | 'practice'

// Suma puntos y racha. El id evita contar dos veces lo que se reenvía. Devuelve false si hay que reintentar.
export async function recordActivity(supabase: SupabaseClient, userId: string, event: { id: string; day: string; kind: Activity; points: number }): Promise<boolean> {
  const { error } = await supabase.rpc('record_study', { p_id: event.id, p_day: event.day, p_kind: event.kind, p_points: event.points })
  if (!error) return true
  if (!missing(error)) return false
  // Base sin migration_v9: se suma directo en las tablas.
  const { data: stats } = await supabase.from('daily_stats').select('words_seen').eq('user_id', userId).eq('date', event.day).maybeSingle()
  const saved = await supabase.from('daily_stats').upsert({ user_id: userId, date: event.day, words_seen: (stats?.words_seen ?? 0) + event.points }, { onConflict: 'user_id,date' })
  if (saved.error) return false
  const { data: profile } = await supabase.from('profiles').select('streak_days, last_active_date').eq('id', userId).single()
  if (profile && (!profile.last_active_date || profile.last_active_date < event.day)) {
    const streak = profile.last_active_date === shiftDay(event.day, -1) ? (profile.streak_days ?? 0) + 1 : 1
    await supabase.from('profiles').update({ streak_days: streak, last_active_date: event.day }).eq('id', userId)
  }
  return true
}
