import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { getDueCount } from '@/lib/dueCount'
import { currentStreak } from '@/lib/streak'

export async function courseProfile() {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')
  const { data: profile } = await supabase
    .from('profiles')
    .select('active_lang, native_language, learning_languages, streak_days, last_active_date, onboarding_completed')
    .eq('id', userId)
    .single()
  if (!profile?.onboarding_completed || !profile.active_lang) redirect('/onboarding')
  return {
    supabase,
    userId,
    profile,
    header: {
      activeLang: profile.active_lang,
      learningLanguages: profile.learning_languages,
      streakDays: currentStreak(profile),
      dueCount: await getDueCount(supabase, userId, profile.active_lang),
    },
  }
}
