'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { reviewWord } from '@/app/actions/vocabulary'
import { schedule } from '@/lib/srs'
import { REVIEW_PHOTO } from '@/lib/photos'
import { COLORS, accentBase } from '@/lib/theme'
import { ListenButton } from '@/components/Audio/ListenButton'
import { useT } from '@/components/i18n/I18nProvider'
import { blank, hint } from '@/lib/cloze'
import { checkAnswer, type Verdict } from '@/lib/answer'
import type { DictKey, ErrorKey } from '@/lib/i18n/dict'
import type { Grade, Language } from '@/types'

interface Card {
  id: string
  word: string
  translation: string
  pinyin?: string
  context?: string
  ease_factor: number
  interval_days: number
  repetitions: number
  last_reviewed_at?: string | null
}

const GRADES: { grade: Grade; labelKey: DictKey; color: string }[] = [
  { grade: 'again', labelKey: 'grade_again', color: COLORS.stateNew },
  { grade: 'hard', labelKey: 'grade_hard', color: 'oklch(60% 0.15 50)' },
  { grade: 'good', labelKey: 'grade_good', color: COLORS.stateKnown },
  { grade: 'easy', labelKey: 'grade_easy', color: COLORS.mossMid },
]

function formatInterval(days: number, t: (key: DictKey, vars?: Record<string, string | number>) => string): string {
  if (days <= 0) return t('time_today')
  if (days === 1) return t('time_tomorrow')
  if (days < 30) return t('time_days', { n: days })
  const months = Math.round(days / 30)
  return months === 1 ? t('time_month') : t('time_months', { n: months })
}

// AC US6.2/US6.3: el frente muestra la oración con la palabra oculta (estilo Anki), y el
// intervalo resultante de cada botón se ve ANTES de elegir — nada de memorizar el algoritmo.
export function ReviewSession({ cards, language }: { cards: Card[]; language: Language }) {
  const t = useT()
  const router = useRouter()
  const [queue, setQueue] = useState(cards)
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [reviewedCount, setReviewedCount] = useState(0)
  const [isPending, startTransition] = useTransition()
  const [answer, setAnswer] = useState('')
  const [verdict, setVerdict] = useState<Verdict>('wrong')
  const [error, setError] = useState<ErrorKey | null>(null)
  const accent = accentBase(language)

  const current = queue[index]

  // AC US6.4: pantalla de cierre cuando no quedan tarjetas.
  if (!current) {
    return (
      <div className="text-center">
        {reviewedCount === 0 && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={REVIEW_PHOTO[language] ?? REVIEW_PHOTO.fr} alt="" className="mx-auto mb-5 h-[170px] w-full max-w-[420px] rounded-3xl object-cover" />
        )}
        {reviewedCount > 0 && (
          <svg
            className="lf-completion-icon mx-auto mb-3"
            width="52"
            height="52"
            viewBox="0 0 32 32"
            aria-hidden="true"
          >
            <path d="M16 4C25 8 27 18 16 28C5 18 7 8 16 4Z" fill={accent} />
            <path d="M16 9V24M16 15L11 11M16 21L21 17" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        )}
        {reviewedCount > 0 && (
          <p
            className="font-jakarta mb-1 text-[11px] font-bold uppercase"
            style={{ letterSpacing: '0.08em', color: accent }}
          >
            {t('review_finished_eyebrow')}
          </p>
        )}
        {reviewedCount > 0 ? (
          <p
            className="font-jakarta mb-2"
            style={{ fontSize: 52, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, color: accent }}
          >
            {reviewedCount}
          </p>
        ) : (
          <h2 className="font-jakarta mb-2" style={{ fontSize: 22, fontWeight: 800, color: COLORS.ink }}>
            {t('review_none_pending')}
          </h2>
        )}
        <p className="mb-6 text-sm" style={{ color: COLORS.muted }}>
          {reviewedCount > 0 ? t('review_words_reviewed') : t('review_none_pending_hint')}
        </p>
        <Link
          href="/library"
          className="lf-tap font-jakarta rounded-full px-6 py-3 text-sm font-bold text-white"
          style={{ background: accent }}
        >
          {t('review_back_to_library')}
        </Link>
      </div>
    )
  }

  // AC US6.5: cada calificación persiste de inmediato (reviewWord), así que salir a la mitad
  // no pierde nada de lo ya calificado — no hay estado "pendiente de guardar" que perder.
  function handleGrade(grade: Grade) {
    startTransition(async () => {
      const result = await reviewWord(current.id, grade)
      if (result.error) {
        setError(result.error)
        return
      }
      // "Otra vez": la tarjeta vuelve al final de esta misma sesión.
      if (grade === 'again') {
        const next = schedule(current, grade)
        setQueue((q) => [...q, { ...current, ...next, last_reviewed_at: new Date().toISOString() }])
      }
      setError(null)
      setReviewedCount((c) => c + 1)
      setRevealed(false)
      setAnswer('')
      setIndex((i) => i + 1)
      // La insignia y el encabezado se ponen al día.
      router.refresh()
    })
  }

  function reveal(value: string) {
    setVerdict(checkAnswer(value, current.word, current.pinyin))
    setRevealed(true)
  }

  const hidden = current.context ? blank(current.context, current.word) : null
  const suggested: Grade = verdict === 'wrong' ? 'again' : verdict === 'accent' ? 'hard' : 'good'

  return (
    <div className="mx-auto max-w-[520px] lg:max-w-none">
      <div className="mb-4 flex items-center gap-3">
        <div className="lf-meter flex-1"><i style={{ width: `${(100 * index) / queue.length}%` }} /></div>
        <b className="text-sm">{index + 1}/{queue.length}</b>
      </div>
      <div className="overflow-hidden rounded-[26px] border lg:grid lg:grid-cols-2" style={{ borderColor: 'var(--line)' }}>
        <div className="relative h-[180px] lg:h-auto lg:min-h-[420px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={REVIEW_PHOTO[language] ?? REVIEW_PHOTO.fr} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="px-6 py-7 text-center lg:self-center lg:px-10">
        {revealed && current.context ? (
          <p className="text-lg leading-relaxed" style={{ color: COLORS.ink }}>
            {current.context}
          </p>
        ) : hidden ? (
          <p className="text-lg leading-relaxed" style={{ color: COLORS.ink }}>
            {hidden}
          </p>
        ) : null}

        {!revealed && (
          <p className="mt-2 text-[28px] font-extrabold leading-tight">
            {hint(current.translation, current.word)}
          </p>
        )}

        {revealed && (
          <div className="mt-4 border-t pt-4" style={{ borderColor: 'rgba(20,24,28,0.1)' }}>
            <p role="status" className="mb-2 text-sm font-bold" style={{ color: verdict === 'wrong' ? COLORS.stateNew : verdict === 'accent' ? COLORS.stateLearning : COLORS.stateKnown }}>
              {t(verdict === 'wrong' ? 'review_wrong' : verdict === 'accent' ? 'review_accent' : 'review_right')}
            </p>
            <p className="font-jakarta" style={{ fontSize: 22, fontWeight: 800, color: accent }}>
              {current.word}
            </p>
            {current.pinyin && <p style={{ color: COLORS.ink }}>{current.pinyin}</p>}
            <p className="mt-1">
              <ListenButton word={current.word} language={language} />
            </p>
            <p className="mt-1 text-sm" style={{ color: COLORS.muted }}>
              {current.translation}
            </p>
          </div>
        )}

        {error && (
          <p role="alert" className="mt-3 text-sm" style={{ color: COLORS.stateNew }}>
            {t(error)}
          </p>
        )}

        {!revealed ? (
          <form
            className="mt-6 flex flex-col items-center gap-3"
            onSubmit={(e) => {
              e.preventDefault()
              reveal(answer)
            }}
          >
            <input
              key={index}
              autoFocus
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder={hidden ? t('review_type_ph') : t('review_type_word')}
              aria-label={hidden ? t('review_type_ph') : t('review_type_word')}
              lang={language}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="lf-option w-full max-w-[320px] px-4 py-3 text-center text-lg font-bold"
            />
            <button type="submit" className="lf-btn w-full max-w-[320px]">
              {t('review_check')}
            </button>
            <button type="button" onClick={() => reveal('')} className="text-sm underline" style={{ color: COLORS.muted }}>
              {t('review_dont_know')}
            </button>
          </form>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {GRADES.map(({ grade, labelKey, color }) => {
              const preview = schedule(current, grade)
              return (
                <button
                  key={grade}
                  type="button"
                  autoFocus={grade === suggested}
                  data-suggested={grade === suggested || undefined}
                  disabled={isPending}
                  onClick={() => handleGrade(grade)}
                  className="lf-tap font-jakarta rounded-xl px-2 py-3 text-sm font-bold disabled:opacity-60"
                  style={{ background: '#fff', color: COLORS.ink, border: '1px solid rgba(20,24,28,0.14)', borderTop: `3px solid ${color}` }}
                >
                  {t(labelKey)}
                  <span className="mt-0.5 block text-[12.5px] font-semibold" style={{ color: COLORS.muted }}>
                    {grade === 'again' ? t('time_today') : formatInterval(preview.interval_days, t)}
                  </span>
                </button>
              )
            })}
          </div>
        )}
        </div>
      </div>

      <div className="mt-6 text-center">
        <Link href="/library" className="text-sm underline" style={{ color: COLORS.muted }}>
          {t('review_exit')}
        </Link>
      </div>
    </div>
  )
}
