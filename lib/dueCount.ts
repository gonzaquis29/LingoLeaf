import type { SupabaseClient } from '@supabase/supabase-js'
import { limitNewCards } from '@/lib/limits'
import { startOfToday } from '@/lib/streak'

// AC US6.1: tarjetas que de verdad tocan hoy (con el cupo diario de nuevas), igual que en la pantalla de repaso.
export async function getDueCount(supabase: SupabaseClient, userId: string, language: string): Promise<number> {
  const mine = () => supabase.from('vocabulary')
  const [{ data: due }, { count: started }] = await Promise.all([
    mine().select('repetitions, last_reviewed_at').eq('user_id', userId).eq('language', language).lte('due_date', new Date().toISOString()),
    mine().select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('language', language).gte('last_reviewed_at', startOfToday()).lte('repetitions', 1),
  ])
  return limitNewCards(due ?? [], started ?? 0).length
}
