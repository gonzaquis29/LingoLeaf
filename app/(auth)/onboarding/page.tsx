import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { AuthCard } from '@/components/Auth/AuthCard'
import { Start } from '@/components/Onboarding/Start'
import { lessonsOf } from '@/lib/course'
import { OFFERED, languageInfo, languageName } from '@/lib/languages'

export const metadata: Metadata = { title: 'Empezar' }

export default async function OnboardingPage() {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) redirect('/login')
  const { data, error } = await supabase.from('profiles').select('onboarding_completed').eq('id', userId).maybeSingle()
  if (error) throw new Error(`Base de datos: ${error.message}`)
  if (data?.onboarding_completed) redirect('/today')
  const levels = { fr: 'De A1 a B2', zh: 'De HSK 1 a HSK 3', en: 'De A1 a C2' } as Record<string, string>
  return (
    <AuthCard>
      <Start languages={OFFERED.map((code) => ({ code, flag: languageInfo(code)?.flag ?? '', name: languageName(code), detail: `${levels[code]} · ${lessonsOf(code).length} lecciones` }))} />
    </AuthCard>
  )
}
