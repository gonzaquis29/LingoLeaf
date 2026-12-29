'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { enqueue } from '@/lib/outbox'
import { schedule } from '@/lib/srs'
import { REVIEW_PHOTO } from '@/lib/photos'
import { COLORS } from '@/lib/theme'
import { ListenButton } from '@/components/Audio/ListenButton'
import { Photo } from '@/components/Shared/Photo'
import { Word } from '@/components/Shared/Word'
import { t } from '@/lib/i18n/t'
import { blank, hint } from '@/lib/cloze'
import { checkAnswer, type Verdict } from '@/lib/answer'
import type { Grade, Language } from '@/types'

interface Card {
  id: string
  word: string
  translation: string
  pinyin?: string
  gender?: string
  context?: string | null
  ease_factor: number
  interval_days: number
  repetitions: number
  last_reviewed_at?: string | null
}

const GRADES = [
  { grade: 'again', key: 'grade_again', color: COLORS.stateNew },
  { grade: 'hard', key: 'grade_hard', color: COLORS.stateLearning },
  { grade: 'good', key: 'grade_good', color: COLORS.stateKnown },
  { grade: 'easy', key: 'grade_easy', color: 'var(--accent)' },
] as const

function intervalText(days: number) {
  if (days <= 0) return t('time_today')
  if (days === 1) return t('time_tomorrow')
  if (days < 30) return t('time_days', { n: days })
  const months = Math.round(days / 30)
  return months === 1 ? t('time_month') : t('time_months', { n: months })
}

// La calificación se guarda en la cola del navegador y se pasa a la siguiente sin esperar a la red.
export function ReviewSession({ cards, language }: { cards: Card[]; language: Language }) {
  const router = useRouter()
  const [queue, setQueue] = useState(cards)
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [answer, setAnswer] = useState('')
  const [verdict, setVerdict] = useState<Verdict>('wrong')
  const [first, setFirst] = useState<Record<string, Grade>>({})
  const current = queue[index]
  const photo = REVIEW_PHOTO[language] ?? REVIEW_PHOTO.fr

  if (!current) {
    const seen = Object.values(first)
    const failed = seen.filter((g) => g === 'again').length
    return (
      <div className="lf-panel mx-auto max-w-[560px] text-center">
        <Photo src={photo} sizes="560px" className="mb-5 h-[170px] w-full rounded-2xl object-cover" />
        {seen.length > 0 ? (
          <>
            <h2 className="text-2xl font-extrabold">Repaso terminado</h2>
            <p className="mt-1" style={{ color: 'var(--muted)' }}>
              {seen.length === 1 ? '1 palabra repasada' : `${seen.length} palabras repasadas`}, {seen.length - failed} a la primera.
            </p>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-extrabold">{t('review_none_pending')}</h2>
            <p className="mt-1" style={{ color: 'var(--muted)' }}>{t('review_none_pending_hint')}</p>
          </>
        )}
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href="/today" className="lf-btn">Volver a Hoy</Link>
          <Link href="/course" className="lf-btn lf-btn-soft">Seguir el curso</Link>
        </div>
      </div>
    )
  }

  function grade(value: Grade) {
    void enqueue({ type: 'review', vocabId: current.id, grade: value })
    setFirst((f) => (current.id in f ? f : { ...f, [current.id]: value }))
    // «Otra vez»: la tarjeta vuelve al final de esta misma sesión.
    const again = value === 'again'
    if (again) setQueue((q) => [...q, { ...current, ...schedule(current, value), last_reviewed_at: new Date().toISOString() }])
    setRevealed(false)
    setAnswer('')
    setIndex(index + 1)
    // Al terminar se ponen al día la insignia y la racha.
    if (!again && index + 1 >= queue.length) setTimeout(() => router.refresh(), 1500)
  }

  function reveal(value: string) {
    setVerdict(checkAnswer(value, current.word, current.pinyin))
    setRevealed(true)
  }

  const hidden = current.context ? blank(current.context, current.word) : null
  const suggested: Grade = verdict === 'wrong' ? 'again' : verdict === 'accent' ? 'hard' : 'good'
  const label = hidden ? t('review_type_ph') : t('review_type_word')

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="lf-meter flex-1" role="progressbar" aria-label="Avance del repaso" aria-valuenow={index} aria-valuemin={0} aria-valuemax={queue.length}><i style={{ width: `${(100 * index) / queue.length}%` }} /></div>
        <b className="text-sm">{index + 1}/{queue.length}</b>
      </div>
      <div className="lf-panel overflow-hidden !p-0 lg:grid lg:grid-cols-[2fr_3fr]">
        <Photo src={photo} eager sizes="(min-width: 1024px) 380px, 100vw" className="hidden h-full min-h-[420px] w-full object-cover lg:block" />
        <div className="px-5 py-7 text-center lg:self-center lg:px-10">
          {(revealed ? current.context : hidden) && <p className="text-lg" lang={language}>{revealed ? current.context : hidden}</p>}
          {!revealed && <p className="mt-2 text-2xl font-extrabold leading-tight">{hint(current.translation, current.word)}</p>}
          {!revealed ? (
            <form className="mx-auto mt-6 flex max-w-[340px] flex-col gap-3" onSubmit={(e) => { e.preventDefault(); reveal(answer) }}>
              <input key={index} autoFocus value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder={label} aria-label={label} lang={language} autoComplete="off" autoCapitalize="off" spellCheck={false} className="lf-option w-full px-4 py-3 text-center text-lg font-bold" />
              <button type="submit" className="lf-btn">{t('review_check')}</button>
              <button type="button" onClick={() => reveal('')} className="py-1 text-sm underline" style={{ color: 'var(--muted)' }}>{t('review_dont_know')}</button>
            </form>
          ) : (
            <>
              <div className="mt-4 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                <p role="status" className="mb-2 text-sm font-bold" style={{ color: verdict === 'right' ? COLORS.stateKnown : verdict === 'accent' ? COLORS.stateLearning : COLORS.stateNew }}>
                  {t(verdict === 'wrong' ? 'review_wrong' : verdict === 'accent' ? 'review_accent' : 'review_right')}
                </p>
                <p className="text-2xl font-extrabold" lang={language}><Word word={current.word} gender={current.gender} /></p>
                {current.pinyin && <p className="text-lg">{current.pinyin}</p>}
                <p className="mb-2 text-base" style={{ color: 'var(--muted)' }}>{current.translation}</p>
                <ListenButton word={current.word} language={language} />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {GRADES.map(({ grade: value, key, color }) => (
                  <button key={value} type="button" autoFocus={value === suggested} data-suggested={value === suggested || undefined} onClick={() => grade(value)} className="rounded-xl border bg-white px-2 py-3 text-sm font-bold" style={{ borderColor: 'var(--line)', borderTop: `3px solid ${color}` }}>
                    {t(key)}
                    <span className="block text-xs font-semibold" style={{ color: 'var(--muted)' }}>{value === 'again' ? 'en esta sesión' : intervalText(schedule(current, value).interval_days)}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
