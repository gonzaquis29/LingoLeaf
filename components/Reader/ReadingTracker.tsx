'use client'

import { useEffect, useRef, useState } from 'react'
import { saveProgress } from '@/app/actions/progress'
import { useT } from '@/components/i18n/I18nProvider'
import { COLORS } from '@/lib/theme'

// Guarda hasta dónde se llegó. El 100 % solo se marca con el botón: ver el final no es haberlo leído.
export function ReadingTracker({ textId }: { textId: string }) {
  const t = useT()
  const [done, setDone] = useState(false)
  const best = useRef(0)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const measure = () => Math.min(95, ((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100)
    const onScroll = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const pct = measure()
        if (pct > best.current + 5) {
          best.current = pct
          saveProgress(textId, pct)
        }
      }, 800)
    }
    saveProgress(textId, 0)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [textId])

  return (
    <div className="mt-4 text-center">
      <button
        type="button"
        disabled={done}
        onClick={() => {
          setDone(true)
          saveProgress(textId, 100)
        }}
        className="text-sm font-semibold underline"
        style={{ color: COLORS.muted }}
      >
        {done ? `✓ ${t('library_read_done')}` : t('reader_mark_read')}
      </button>
    </div>
  )
}
