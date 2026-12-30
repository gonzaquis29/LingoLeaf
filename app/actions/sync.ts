'use server'

import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { recordActivity } from '@/lib/activity'
import { dayIn, shiftDay, userZone } from '@/lib/day'
import { POINTS } from '@/lib/limits'
import { mergeProgress } from '@/lib/merge'
import { knownCardState, newCardState, placedCardState, schedule } from '@/lib/srs'
import { lessonsOf } from '@/lib/course'
import { levelStep } from '@/lib/languages'
import { startedKey, startedOn } from '@/lib/limits'
import type { Op, SyncResult } from '@/lib/outbox'

// Errores que no se arreglan reintentando: dato no válido, sin permiso o límite de la cuenta.
const hopeless = (error: { code?: string }) => /^(22|23|42501|P0001)/.test(error.code ?? '')

// Aplica lo que el navegador fue guardando en su cola. Todo se puede repetir sin efecto doble,
// porque una respuesta perdida hace que el navegador lo mande otra vez.
export async function sync(ops: Op[]): Promise<SyncResult> {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  const result: SyncResult = { userId, done: [], added: {}, merged: {} }
  if (!userId || !Array.isArray(ops)) return result
  const today = dayIn(await userZone())
  const clampDay = (day: string) => (/^\d{4}-\d{2}-\d{2}$/.test(day) && day <= today && day >= shiftDay(today, -7) ? day : today)

  for (const op of ops.slice(0, 50)) {
    if (op.owner && op.owner !== userId) continue
    const finish = (error: { code?: string } | null) => void ((!error || hopeless(error)) && result.done.push(op.id))
    const at = new Date(Math.min(Number(op.at) || Date.now(), Date.now()))

    if (op.type === 'review') {
      const { data: card, error } = await supabase
        .from('vocabulary').select('language, ease_factor, interval_days, repetitions, last_reviewed_at').eq('id', op.vocabId).eq('user_id', userId).maybeSingle()
      if (error || !card) {
        finish(error)
        continue
      }
      // Ya aplicada en un envío anterior.
      if (card.last_reviewed_at && Date.parse(card.last_reviewed_at) >= at.getTime()) {
        finish(null)
        continue
      }
      const next = schedule(card, op.grade, at)
      const saved = await supabase.from('vocabulary').update({ ...next, last_reviewed_at: at.toISOString() }).eq('id', op.vocabId).eq('user_id', userId)
      if (!saved.error) {
        const day = clampDay(op.day)
        await recordActivity(supabase, userId, { id: op.id, day, kind: 'review', points: POINTS.review })
        // Solo las que se ven por primera vez gastan el cupo de nuevas; las falladas de antes, no.
        if (!card.last_reviewed_at && card.repetitions === 0) {
          const key = startedKey(card.language)
          const { data: row } = await supabase.from('course_progress').select('value').eq('user_id', userId).eq('key', key).maybeSingle()
          await supabase.from('course_progress').upsert({ user_id: userId, key, value: `${day}:${startedOn(row?.value, day) + 1}` }, { onConflict: 'user_id,key' })
        }
      }
      finish(saved.error)
    } else if (op.type === 'words') {
      const card = op.known ? knownCardState() : newCardState()
      const rows = op.words
        .slice(0, 60)
        .map((w) => ({ word: w.word.trim().slice(0, 100), translation: w.meaning.trim().slice(0, 600), context: w.context?.slice(0, 300), text_id: w.textId }))
        .filter((w) => w.word && w.translation)
        .map((w) => ({ ...w, user_id: userId, language: op.language, ...card }))
      if (!rows.length) {
        finish(null)
        continue
      }
      const { data, error } = await supabase
        .from('vocabulary').upsert(rows, { onConflict: 'user_id,word,language', ignoreDuplicates: !op.known }).select('id')
      result.added[op.id] = data?.length ?? 0
      finish(error)
    } else if (op.type === 'placed') {
      // La prueba de nivel dio por sabido lo anterior: esas palabras entran como conocidas y se comprueban de a pocas.
      const seen = new Set<string>()
      const rows = lessonsOf(op.language)
        .filter((u) => levelStep(u.level) < levelStep(op.level))
        .flatMap((u) => u.words.map(([word, translation]) => ({ word, translation, context: u.context[word] ?? null })))
        .filter((w) => !seen.has(w.word) && seen.add(w.word))
        .map((w, n) => ({ ...w, user_id: userId, language: op.language, ...placedCardState(n) }))
      let failed: { code?: string } | null = null
      for (let from = 0; from < rows.length && !failed; from += 300) failed = (await supabase.from('vocabulary').upsert(rows.slice(from, from + 300), { onConflict: 'user_id,word,language', ignoreDuplicates: true })).error
      finish(failed)
    } else if (op.type === 'study') {
      if (await recordActivity(supabase, userId, { id: op.id, day: clampDay(op.day), kind: op.kind, points: POINTS[op.kind] })) result.done.push(op.id)
    } else if (op.type === 'read') {
      const { data, error } = await supabase.from('reading_progress').select('progress_pct, completed').eq('user_id', userId).eq('text_id', op.textId).maybeSingle()
      if (error) {
        finish(error)
        continue
      }
      const best = Math.max(Math.min(100, Math.max(0, Math.round(op.pct))), data?.progress_pct ?? 0)
      const saved = await supabase.from('reading_progress').upsert(
        { user_id: userId, text_id: op.textId, progress_pct: best, completed: best >= 100, last_read_at: at.toISOString() },
        { onConflict: 'user_id,text_id' }
      )
      if (!saved.error && best >= 100 && !data?.completed) await recordActivity(supabase, userId, { id: op.id, day: clampDay(op.day), kind: 'reading', points: POINTS.reading })
      finish(saved.error)
    } else if (op.type === 'progress') {
      if (!op.key.startsWith('lf-') || op.key.startsWith('lf-srv-') || op.key.length > 80 || op.value.length > 200000) {
        result.done.push(op.id)
        continue
      }
      const { data, error } = await supabase.from('course_progress').select('value, updated_at').eq('user_id', userId).eq('key', op.key).maybeSingle()
      if (error) {
        // Sin la tabla (falta migration_v8) el progreso queda solo en el navegador.
        if (error.code === 'PGRST205' || error.code === '42P01') result.done.push(op.id)
        continue
      }
      const value = data ? mergeProgress(op.key, { value: op.value, at: at.getTime() }, { value: data.value, at: Date.parse(data.updated_at) }) : op.value
      const saved = await supabase.from('course_progress').upsert({ user_id: userId, key: op.key, value, updated_at: new Date(Math.max(at.getTime(), data ? Date.parse(data.updated_at) : 0)).toISOString() }, { onConflict: 'user_id,key' })
      if (!saved.error && value !== op.value) result.merged[op.key] = value
      finish(saved.error)
    }
  }
  return result
}

export async function loadProgress(): Promise<{ userId: string; rows: Record<string, { value: string; at: number }> } | null> {
  const supabase = await createClient()
  const userId = await getUserId(supabase)
  if (!userId) return null
  const { data, error } = await supabase.from('course_progress').select('key, value, updated_at').eq('user_id', userId)
  if (error) return { userId, rows: {} }
  return { userId, rows: Object.fromEntries(data.filter((r) => !r.key.startsWith('lf-srv-')).map((r) => [r.key, { value: r.value, at: Date.parse(r.updated_at) }])) }
}
