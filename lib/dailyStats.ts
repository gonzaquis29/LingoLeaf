import type { SupabaseClient } from '@supabase/supabase-js'
import { today } from '@/lib/streak'

// daily_stats.words_seen guarda los puntos de cada día (repasos, lecciones, juegos y simulacros).
export async function countReview(supabase: SupabaseClient, userId: string) {
  const date = today()
  const { data } = await supabase.from('daily_stats').select('words_seen').eq('user_id', userId).eq('date', date).maybeSingle()
  await supabase.from('daily_stats').upsert({ user_id: userId, date, words_seen: (data?.words_seen ?? 0) + 1 }, { onConflict: 'user_id,date' })
}
