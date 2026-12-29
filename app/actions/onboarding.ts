'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { lessonsOf } from '@/lib/course'
import { OFFERED } from '@/lib/languages'
import type { Language } from '@/types'

// Termina en la primera lección, o en la prueba de nivel si ya sabe algo.
export async function startLearning(language: Language, knows: boolean): Promise<{ error: true }> {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')
  if (!OFFERED.includes(language)) return { error: true }
  const { data, error } = await supabase.from('profiles').update({ native_language: 'es', learning_languages: [language], active_lang: language, onboarding_completed: true }).eq('id', userId).select('id')
  if (error || !data.length) return { error: true }
  // Constancia de lo que aceptó al registrarse (si la columna existe: migration_v9).
  const { data: claims } = await supabase.auth.getClaims()
  const accepted = (claims?.claims.user_metadata as { terms_accepted_at?: string } | undefined)?.terms_accepted_at
  if (accepted) await supabase.from('profiles').update({ terms_accepted_at: accepted }).eq('id', userId).is('terms_accepted_at', null)
  redirect(knows ? '/level' : `/course/${lessonsOf(language)[0].id}`)
}
