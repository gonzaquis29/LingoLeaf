'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { enqueue } from '@/lib/outbox'
import { t } from '@/lib/i18n/t'
import { VERDICT } from '@/components/Course/Ask'
import { checkAnswer, isRight, type Verdict } from '@/lib/answer'
import { hint } from '@/lib/cloze'
import { COLORS } from '@/lib/theme'
import type { Language } from '@/types'

interface Item {
  word: string
  translation: string
  sentence: string
  hidden: string
  pinyin?: string
  gender?: string
}

export function ClozeSession({ items: initial, language }: { items: Item[]; language: Language }) {
  const router = useRouter()
  const [items] = useState(initial)
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [score, setScore] = useState(0)
  const item = items[index]

  if (!item)
    return (
      <div className="lf-panel text-center">
        <p className="mb-4 text-xl font-extrabold">{t('practice_score', { n: score, total: items.length })}</p>
        <button type="button" className="lf-btn" onClick={() => window.location.reload()}>{t('practice_again')}</button>
      </div>
    )

  return (
    <div className="lf-panel">
      <div className="mb-5 flex items-center gap-3">
        <div className="lf-meter flex-1"><i style={{ width: `${(100 * index) / items.length}%` }} /></div>
        <b className="text-sm">{index + 1}/{items.length}</b>
      </div>
      <p className="text-xl font-bold" lang={language}>{verdict ? item.sentence : item.hidden}</p>
      <p className="mt-2 text-base" style={{ color: 'var(--muted)' }}>{hint(item.translation, item.word)}</p>
      <form
        className="mt-5 flex flex-wrap gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (verdict) {
            if (index + 1 === items.length) {
              void enqueue({ type: 'study', kind: 'practice' })
              router.refresh()
            }
            setIndex(index + 1)
            setAnswer('')
            setVerdict(null)
            return
          }
          const result = checkAnswer(answer, item.word, { pinyin: item.pinyin, gender: item.gender })
          setVerdict(result)
          if (isRight(result)) setScore((s) => s + 1)
        }}
      >
        <input autoFocus value={answer} onChange={(e) => setAnswer(e.target.value)} readOnly={verdict !== null} placeholder={t('review_type_ph')} aria-label={t('review_type_ph')} lang={language} autoComplete="off" autoCapitalize="off" spellCheck={false} className="lf-option min-w-0 flex-1 basis-[220px] px-4 py-3 text-lg" />
        <button type="submit" className="lf-btn">{verdict ? t('common_next_item') : t('review_check')}</button>
      </form>
      {verdict && (
        <p role="status" className="mt-3 font-bold" style={{ color: isRight(verdict) ? COLORS.stateKnown : COLORS.stateNew }}>
          {t(VERDICT[verdict])}: {item.word}{item.pinyin ? ` (${item.pinyin})` : ''}
        </p>
      )}
    </div>
  )
}
