'use server'

import { createClient } from '@/lib/supabase/server'

export async function saveProgress(textId: string, pct: number) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return

  const value = Math.min(100, Math.max(0, Math.round(pct)))
  const { data } = await supabase.from('reading_progress').select('progress_pct').eq('user_id', user.id).eq('text_id', textId).maybeSingle()
  const best = Math.max(value, data?.progress_pct ?? 0)
  await supabase.from('reading_progress').upsert(
    { user_id: user.id, text_id: textId, progress_pct: best, completed: best >= 100, last_read_at: new Date().toISOString() },
    { onConflict: 'user_id,text_id' }
  )
}
