'use client'

import { useState, useTransition } from 'react'
import { saveWord } from '@/app/actions/vocabulary'
import type { Language } from '@/types'

export function AddButton({ word, meaning, language }: { word: string; meaning: string; language: Language }) {
  const [saved, setSaved] = useState(false)
  const [pending, start] = useTransition()
  return (
    <button
      type="button"
      className="lf-btn lf-btn-soft shrink-0"
      disabled={pending || saved}
      aria-label={`Añadir ${word} al repaso`}
      onClick={() => start(async () => setSaved(!(await saveWord({ word, translation: meaning, language })).error))}
    >
      {saved ? '✓' : '+'}
    </button>
  )
}
