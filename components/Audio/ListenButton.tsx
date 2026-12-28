'use client'

import { useState } from 'react'
import { findRecording, type Recording } from '@/lib/audio'
import { useT } from '@/components/i18n/I18nProvider'
import { Icon } from '@/components/Shared/Icon'
import { COLORS } from '@/lib/theme'

export function ListenButton({ word, language }: { word: string; language: string }) {
  const t = useT()
  const [state, setState] = useState<{ word: string; recording?: Recording; failed?: 'none' | 'error' } | null>(null)
  const current = state?.word === word ? state : null

  async function play(rate: number) {
    try {
      const recording = current?.recording ?? (await findRecording(word, language))
      if (!recording) return setState({ word, failed: 'none' })
      setState({ word, recording })
      const audio = new Audio(recording.url)
      audio.playbackRate = rate
      await audio.play()
    } catch {
      setState({ word, failed: 'error' })
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      {[1, 0.7].map((rate) => (
        <button
          key={rate}
          type="button"
          onClick={() => play(rate)}
          className="flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold"
          aria-label={t(rate === 1 ? 'bubble_listen' : 'audio_slow')}
          style={{ background: COLORS.mossSoft, color: COLORS.ink }}
        >
          <Icon name="speaker" size={15} />
          {rate !== 1 && t('audio_slow')}
        </button>
      ))}
      {current?.failed && (
        <span role="status" className="text-xs" style={{ color: COLORS.muted }}>
          {t(current.failed === 'none' ? 'audio_none' : 'audio_error')}
        </span>
      )}
      {current?.recording && (
        <a href={current.recording.page} target="_blank" rel="noreferrer" className="block w-full text-[10.5px] underline" style={{ color: COLORS.muted }}>
          {current.recording.speaker} · {current.recording.license} · Lingua Libre
        </a>
      )}
    </span>
  )
}
