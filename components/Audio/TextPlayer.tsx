'use client'

import { useRef } from 'react'
import { useT } from '@/components/i18n/I18nProvider'
import { TEXT_AUDIO } from '@/lib/audio'
import { COLORS } from '@/lib/theme'

export function TextPlayer({ title }: { title: string }) {
  const t = useT()
  const ref = useRef<HTMLAudioElement>(null)
  const source = TEXT_AUDIO[title]
  if (!source) return null
  return (
    <div className="mb-4">
      <audio ref={ref} src={source.url} controls preload="none" className="w-full" />
      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs" style={{ color: COLORS.muted }}>
        {[0.75, 1].map((rate) => (
          <button
            key={rate}
            type="button"
            className="underline"
            onClick={() => {
              if (ref.current) ref.current.playbackRate = rate
            }}
          >
            {rate}×
          </button>
        ))}
        <a href={source.page} target="_blank" rel="noreferrer" className="underline">
          {t('audio_credit')}
        </a>
      </div>
    </div>
  )
}
