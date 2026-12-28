import type { SupabaseClient } from '@supabase/supabase-js'

const ZONE = process.env.APP_TIMEZONE ?? 'America/Lima'
const day = (date: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: ZONE }).format(date)
const yesterday = () => day(new Date(Date.now() - 86400000))

export const today = () => day(new Date())
export const startOfToday = () => new Date(`${today()}T00:00:00${process.env.APP_UTC_OFFSET ?? '-05:00'}`).toISOString()

// La racha sube al guardar o repasar una palabra, una vez por día.
export async function touchStreak(supabase: SupabaseClient, userId: string) {
  const { data } = await supabase.from('profiles').select('streak_days, last_active_date').eq('id', userId).single()
  const today = day(new Date())
  if (!data || data.last_active_date === today) return
  const streak = data.last_active_date === yesterday() ? data.streak_days + 1 : 1
  await supabase.from('profiles').update({ streak_days: streak, last_active_date: today }).eq('id', userId)
}

// Si pasó un día entero sin actividad, la racha que se muestra es 0.
export function currentStreak(profile: { streak_days: number | null; last_active_date?: string | null }) {
  const last = profile.last_active_date
  return last === day(new Date()) || last === yesterday() ? (profile.streak_days ?? 0) : 0
}
