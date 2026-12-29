'use client'

import { useEffect, useRef, useState } from 'react'
import { enqueue } from '@/lib/outbox'
import { t } from '@/lib/i18n/t'

// Guarda hasta dónde se llegó. El 100 % solo se marca con el botón: ver el final no es haberlo leído.
export function ReadingTracker({ textId, completed }: { textId: string; completed: boolean }) {
  const [done, setDone] = useState(completed)
  const best = useRef(completed ? 100 : 0)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const save = (pct: number) => void enqueue({ type: 'read', textId, pct })
    const onScroll = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const pct = Math.min(95, ((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100)
        if (pct > best.current + 5) save((best.current = pct))
      }, 800)
    }
    save(0)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [textId])

  return (
    <div className="mt-6 text-center">
      <button
        type="button"
        disabled={done}
        className="lf-btn lf-btn-soft"
        onClick={() => {
          setDone(true)
          best.current = 100
          void enqueue({ type: 'read', textId, pct: 100 })
        }}
      >
        {done ? `✓ ${t('library_read_done')}` : t('reader_mark_read')}
      </button>
    </div>
  )
}
