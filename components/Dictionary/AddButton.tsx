'use client'

import { useState } from 'react'
import { enqueue } from '@/lib/outbox'
import type { Language } from '@/types'

export function AddButton({ word, meaning, language }: { word: string; meaning: string; language: Language }) {
  const [saved, setSaved] = useState(false)
  return (
    <button
      type="button"
      className="lf-btn lf-btn-soft shrink-0"
      disabled={saved}
      aria-label={saved ? `${word}: en tu repaso` : `Añadir ${word} al repaso`}
      onClick={() => {
        setSaved(true)
        void enqueue({ type: 'words', language, words: [{ word, meaning }] })
      }}
    >
      {saved ? '✓' : '+'}
    </button>
  )
}
