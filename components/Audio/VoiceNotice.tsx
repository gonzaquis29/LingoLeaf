'use client'

import { useVoiceMissing } from '@/lib/voice'
import { languageName } from '@/lib/languages'
import type { Language } from '@/types'

// Dice la verdad sobre el audio: qué voz suena y qué hacer si este aparato no tiene ninguna.
export function VoiceNotice({ language }: { language: Language }) {
  const missing = useVoiceMissing(language)
  if (!missing) return <p className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>Voz sintética de tu dispositivo.</p>
  return (
    <p role="status" className="mt-2 rounded-2xl p-3 text-sm" style={{ background: 'var(--warn-soft)' }}>
      Este dispositivo no tiene voz en {languageName(language).toLowerCase()}, así que este audio no sonará. Puedes instalarla en los ajustes del sistema (busca «texto a voz») o abrir LingoLeaf en Chrome o Edge.
    </p>
  )
}
