'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { loadProgress } from '@/app/actions/sync'
import { mergeProgress } from '@/lib/merge'
import { flush, enqueue, usePending, whenMerged, OWNER } from '@/lib/outbox'
import { rememberGoal, timeOf, writeRaw } from '@/lib/localStore'

const isProgress = (key: string) => /^lf-(mistakes|course-done|level-|exam|step-|lesson-day|best-|writing-|goal|round-|rules-|why)/.test(key)

async function join() {
  const cloud = await loadProgress()
  if (!cloud) return
  const owner = localStorage.getItem(OWNER)
  // Otra cuenta en el mismo navegador: su progreso no se mezcla con el tuyo.
  if (owner && owner !== cloud.userId) Object.keys(localStorage).filter((k) => isProgress(k) || k === 'lf-times').forEach((k) => localStorage.removeItem(k))
  localStorage.setItem(OWNER, cloud.userId)
  for (const key of new Set([...Object.keys(cloud.rows), ...Object.keys(localStorage).filter(isProgress)])) {
    const local = { value: localStorage.getItem(key) ?? '', at: timeOf(key) }
    const remote = cloud.rows[key] ?? { value: '', at: 0 }
    const value = mergeProgress(key, local, remote)
    if (value !== local.value) writeRaw(key, value, false, Math.max(local.at, remote.at))
    if (value !== remote.value) void enqueue({ type: 'progress', key, value })
  }
  rememberGoal()
}

// Al entrar junta el progreso de este navegador con el de la cuenta y envía lo que quedó pendiente.
export function CloudSync() {
  const pending = usePending()
  const online = useSyncExternalStore(
    (cb) => {
      addEventListener('online', cb)
      addEventListener('offline', cb)
      return () => {
        removeEventListener('online', cb)
        removeEventListener('offline', cb)
      }
    },
    () => navigator.onLine,
    () => true
  )

  useEffect(() => {
    whenMerged((key, value) => {
      const at = timeOf(key)
      writeRaw(key, mergeProgress(key, { value: localStorage.getItem(key) ?? '', at }, { value, at }), false, at)
    })
    // La racha y la meta usan la fecha de quien estudia, no la del servidor.
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (zone) document.cookie = `lf-tz=${encodeURIComponent(zone)}; path=/; max-age=31536000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`
    void join().catch(() => {}).then(() => flush())
    const retry = () => {
      if (document.visibilityState === 'visible') void flush()
    }
    addEventListener('online', retry)
    document.addEventListener('visibilitychange', retry)
    return () => {
      removeEventListener('online', retry)
      document.removeEventListener('visibilitychange', retry)
    }
  }, [])

  if (online && !pending) return null
  return (
    <p role="status" className="fixed inset-x-0 top-0 z-50 px-4 py-2 text-center text-sm font-bold" style={{ background: 'var(--accent-strong)', color: '#fff' }}>
      {online ? 'Guardando tus avances…' : 'Sin conexión. Puedes seguir: tus avances se guardan aquí y se envían al volver.'}
    </p>
  )
}
