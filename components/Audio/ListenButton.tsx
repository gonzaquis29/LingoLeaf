'use client'

import { useState } from 'react'
import { findRecording, type Recording } from '@/lib/audio'
import { speak } from '@/lib/voice'
import { t } from '@/lib/i18n/t'
import { Icon } from '@/components/Shared/Icon'

// Suena la grabación de una persona si existe (Lingua Libre); si no, la voz del dispositivo. El crédito va en ⓘ.
export function ListenButton({ word, language }: { word: string; language: string }) {
  const [state, setState] = useState<{ word: string; recording: Recording | null } | null>(null)
  const [open, setOpen] = useState(false)
  const current = state?.word === word ? state : null

  async function play() {
    try {
      const recording = current ? current.recording : await findRecording(word, language)
      setState({ word, recording })
      if (recording) return await new Audio(recording.url).play()
    } catch {
      // sin red o sin permiso para sonar: voz del dispositivo
    }
    speak(word, language)
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      <button type="button" onClick={play} className="lf-round" aria-label={`${t('bubble_listen')}: ${word}`}>
        <Icon name="speaker" size={18} />
      </button>
      {current && (
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="De quién es esta voz" className="h-8 w-8 text-sm" style={{ color: 'var(--muted)' }}>ⓘ</button>
      )}
      {current && open && (
        <span className="basis-full text-xs" style={{ color: 'var(--muted)' }}>
          {current.recording ? <a href={current.recording.page} target="_blank" rel="noreferrer" className="underline">{current.recording.speaker} · {current.recording.license} · Lingua Libre</a> : 'Voz sintética de tu dispositivo'}
        </span>
      )}
    </span>
  )
}
