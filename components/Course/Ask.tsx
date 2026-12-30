'use client'

import { useState } from 'react'
import { Heard, Options } from '@/components/Course/Items'
import { checkAnswer, isRight, type Verdict } from '@/lib/answer'
import { t } from '@/lib/i18n/t'
import type { Item } from '@/lib/practice'

export const VERDICT = { right: 'review_right', accent: 'review_accent', article: 'review_article', tone: 'review_tone', wrong: 'review_wrong' } as const

// Una pregunta: se elige entre opciones o se escribe. Avisa una sola vez si salió bien.
// Quien la usa le pone un `key` distinto por turno, para que empiece limpia.
export function Ask({ item, onAnswer }: { item: Item; onAnswer: (right: boolean) => void }) {
  const [chosen, setChosen] = useState<number>()
  const [text, setText] = useState('')
  const [verdict, setVerdict] = useState<Verdict>()

  if (!item.typed)
    return (
      <>
        <Heard item={item} />
        <Options item={item} chosen={chosen} reveal={chosen !== undefined} onChoose={(i) => { setChosen(i); onAnswer(i === item.correct_index) }} />
      </>
    )

  const { answer, pinyin, gender } = item.typed
  function check(value: string) {
    const result = checkAnswer(value, answer, { pinyin, gender })
    setVerdict(result)
    onAnswer(isRight(result))
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (!verdict) check(text) }}>
      <input autoFocus value={text} onChange={(e) => setText(e.target.value)} readOnly={!!verdict} lang={item.language} aria-label="Tu respuesta" placeholder={pinyin ? 'Escribe en pinyin o caracteres' : 'Escribe aquí'} autoComplete="off" autoCapitalize="off" spellCheck={false} data-state={verdict && (isRight(verdict) ? 'right' : 'wrong')} className="lf-option lf-answer w-full px-4 py-3 text-lg font-semibold" />
      {verdict ? (
        <p role="status" className="mt-3 text-base"><b>{t(VERDICT[verdict])}:</b> <span lang={item.language}>{answer}</span>{pinyin && ` (${pinyin})`}</p>
      ) : (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="submit" className="lf-btn flex-1" disabled={!text.trim()}>{t('review_check')}</button>
          <button type="button" className="px-2 py-2 text-sm underline" onClick={() => check('')}>{t('review_dont_know')}</button>
        </div>
      )}
    </form>
  )
}
