'use client'

import { useState } from 'react'
import { useT } from '@/components/i18n/I18nProvider'
import { checkAnswer, type Verdict } from '@/lib/answer'
import { hint } from '@/lib/cloze'
import { COLORS, accentBase } from '@/lib/theme'
import type { Language } from '@/types'

interface Item {
  word: string
  translation: string
  sentence: string
  hidden: string
  pinyin?: string
}

export function ClozeSession({ items, language }: { items: Item[]; language: Language }) {
  const t = useT()
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [score, setScore] = useState(0)
  const item = items[index]
  const accent = accentBase(language)

  if (!item) {
    return (
      <div className="text-center">
        <p className="mb-4 text-lg font-bold">{t('practice_score', { n: score, total: items.length })}</p>
        <button type="button" onClick={() => window.location.reload()} className="underline">
          {t('practice_again')}
        </button>
      </div>
    )
  }

  return (
    <div>
      <p className="mb-3 text-xs" style={{ color: COLORS.muted }}>
        {index + 1} / {items.length}
      </p>
      <p className="text-lg leading-relaxed" lang={language}>
        {verdict ? item.sentence : item.hidden}
      </p>
      <p className="mt-2 text-sm" style={{ color: COLORS.muted }}>
        {hint(item.translation, item.word)}
      </p>
      <form
        className="mt-5 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (verdict) {
            setIndex((i) => i + 1)
            setAnswer('')
            setVerdict(null)
            return
          }
          const result = checkAnswer(answer, item.word, item.pinyin)
          setVerdict(result)
          if (result === 'right') setScore((s) => s + 1)
        }}
      >
        <input
          autoFocus
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          readOnly={verdict !== null}
          placeholder={t('review_type_ph')}
          aria-label={t('review_type_ph')}
          lang={language}
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 rounded-full px-4 py-2.5"
          style={{ border: '1px solid rgba(20,24,28,0.2)' }}
        />
        <button type="submit" className="rounded-full px-5 py-2.5 text-sm font-bold text-white" style={{ background: accent }}>
          {verdict ? t('common_next_item') : t('review_check')}
        </button>
      </form>
      {verdict && (
        <p role="status" className="mt-3 font-bold" style={{ color: verdict === 'right' ? COLORS.stateKnown : COLORS.stateNew }}>
          {t(verdict === 'wrong' ? 'review_wrong' : verdict === 'accent' ? 'review_accent' : 'review_right')} — {item.word}
          {item.pinyin ? ` (${item.pinyin})` : ''}
        </p>
      )}
    </div>
  )
}
