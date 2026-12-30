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
import { Ask, VERDICT } from '@/components/Course/Ask'
import { playWord } from '@/components/Course/Exercises'
import { recordAnswer, recordRule } from '@/lib/localStore'
import { ruleOf, type Item } from '@/lib/practice'
import { useVoiceMissing } from '@/lib/voice'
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

// La misma palabra se pregunta de tres maneras según cuánto lleve: primero reconocerla al leer, después
// escribirla, y luego se alterna reconocerla de oído con volver a escribirla.
type Mode = 'leer' | 'escribir' | 'oir'
export const modeFor = (card: { repetitions: number; last_reviewed_at?: string | null }): Mode =>
  !card.last_reviewed_at && card.repetitions === 0 ? 'leer' : card.repetitions >= 2 && card.repetitions % 2 === 0 ? 'oir' : 'escribir'

// La calificación se guarda en la cola del navegador y se pasa a la siguiente sin esperar a la red.
export function ReviewSession({ cards, rules = [], language, more = 0 }: { cards: Card[]; rules?: Item[]; language: Language; more?: number }) {
  const router = useRouter()
  const [queue, setQueue] = useState(cards)
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [answer, setAnswer] = useState('')
  const [verdict, setVerdict] = useState<Verdict>('wrong')
  const [first, setFirst] = useState<Record<string, Grade>>({})
  const [ruleAt, setRuleAt] = useState(0)
  const [ruleOk, setRuleOk] = useState<boolean>()
  const [ruleRight, setRuleRight] = useState(0)
  const silent = useVoiceMissing(language)
  const current = queue[index]
  const total = queue.length + rules.length
  const photo = REVIEW_PHOTO[language] ?? REVIEW_PHOTO.fr

  const meter = (at: number) => (
    <div className="mb-4 flex items-center gap-3">
      <div className="lf-meter flex-1" role="progressbar" aria-label="Avance del repaso" aria-valuenow={at} aria-valuemin={0} aria-valuemax={total}><i style={{ width: `${(100 * at) / total}%` }} /></div>
      <b className="text-sm">{at + 1}/{total}</b>
    </div>
  )

  const rule = rules[ruleAt]
  if (!current && rule)
    return (
      <div className="mx-auto max-w-[680px]">
        {meter(queue.length + ruleAt)}
        <div className="lf-panel">
          <p className="mb-1 text-sm font-bold" style={{ color: 'var(--accent)' }}>Gramática · {rule.rule?.title}</p>
          <h2 className="mb-4 text-xl font-extrabold">{rule.question}</h2>
          <Ask key={rule.key} item={rule} onAnswer={(ok) => { setRuleOk(ok); if (ok) setRuleRight(ruleRight + 1); recordAnswer(rule, ok); recordRule(language, ruleOf(rule.key)!, ok); void enqueue({ type: 'study', kind: 'practice' }) }} />
          {ruleOk === false && rule.rule?.example && <p className="mt-4 rounded-2xl p-4" style={{ background: 'var(--accent-soft)' }}>{rule.rule.example}</p>}
          {ruleOk !== undefined && <button type="button" autoFocus className="lf-btn mt-5 w-full" onClick={() => { setRuleOk(undefined); setRuleAt(ruleAt + 1); if (ruleAt + 1 === rules.length) setTimeout(() => router.refresh(), 1500) }}>Continuar</button>}
        </div>
      </div>
    )

  if (!current) {
    const seen = Object.values(first)
    const failed = seen.filter((g) => g === 'again').length
    return (
      <div className="lf-panel mx-auto max-w-[560px] text-center">
        <Photo src={photo} sizes="560px" className="mb-5 h-[170px] w-full rounded-2xl object-cover" />
        {seen.length > 0 || rules.length > 0 ? (
          <>
            <h2 className="text-2xl font-extrabold">{more > 0 ? 'Por hoy ya está' : 'Repaso terminado'}</h2>
            <p className="mt-1" style={{ color: 'var(--muted)' }}>
              {[seen.length > 0 && `${seen.length === 1 ? '1 palabra' : `${seen.length} palabras`}, ${seen.length - failed} a la primera`, rules.length > 0 && `${rules.length === 1 ? '1 pregunta' : `${rules.length} preguntas`} de gramática, ${ruleRight} bien`].filter(Boolean).join('. ')}.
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
          {more > 0 ? <a href="/review" className="lf-btn lf-btn-soft">Seguir con las otras {more}</a> : <Link href="/course" className="lf-btn lf-btn-soft">Seguir el curso</Link>}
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
    if (!again && index + 1 >= queue.length && !rules.length) setTimeout(() => router.refresh(), 1500)
  }

  function reveal(value: string) {
    setVerdict(checkAnswer(value, current.word, { pinyin: current.pinyin, gender: current.gender }))
    setRevealed(true)
  }

  const hidden = current.context ? blank(current.context, current.word) : null
  const wanted = modeFor(current)
  const mode: Mode = wanted === 'oir' && silent ? 'leer' : wanted
  // Al leer u oír, quien estudia dice si la sabía; al escribir se sugiere según lo escrito.
  const suggested: Grade | undefined = mode !== 'escribir' ? undefined : verdict === 'wrong' ? 'again' : verdict === 'right' ? 'good' : 'hard'
  const label = hidden ? t('review_type_ph') : t('review_type_word')

  return (
    <div>
      {meter(index)}
      <div className="lf-panel overflow-hidden !p-0 lg:grid lg:grid-cols-[2fr_3fr]">
        <Photo src={photo} eager sizes="(min-width: 1024px) 380px, 100vw" className="hidden h-full min-h-[420px] w-full object-cover lg:block" />
        <div className="px-5 py-7 text-center lg:self-center lg:px-10">
          <p className="mb-3 text-sm font-bold" style={{ color: 'var(--accent)' }}>{mode === 'leer' ? '¿Qué significa?' : mode === 'oir' ? 'Escucha: ¿qué significa?' : 'Escríbela'}</p>
          {mode !== 'escribir' && !revealed && (
            <>
              {mode === 'leer' && <><p className="text-3xl font-extrabold" lang={language}><Word word={current.word} gender={current.gender} /></p>{current.pinyin && <p className="text-lg">{current.pinyin}</p>}{current.context && <p className="mt-2 text-lg" lang={language} style={{ color: 'var(--muted)' }}>{current.context}</p>}</>}
              {mode === 'oir' && <p className="flex flex-wrap justify-center gap-2">{[false, true].map((slow) => <button key={String(slow)} type="button" autoFocus={!slow} className="lf-btn lf-btn-soft" onClick={() => void playWord(current.word, language, slow)}>{slow ? 'Lento' : '▶ Escuchar'}</button>)}</p>}
              <p className="mt-6 text-sm" style={{ color: 'var(--muted)' }}>Piénsalo o dilo en voz alta antes de verlo.</p>
              <button type="button" autoFocus={mode === 'leer'} className="lf-btn mt-3" onClick={() => setRevealed(true)}>Ver la respuesta</button>
            </>
          )}
          {(revealed ? current.context : mode === 'escribir' && hidden) && <p className="text-lg" lang={language}>{revealed ? current.context : hidden}</p>}
          {!revealed && mode === 'escribir' && <p className="mt-2 text-2xl font-extrabold leading-tight">{hint(current.translation, current.word)}</p>}
          {!revealed ? mode === 'escribir' && (
            <form className="mx-auto mt-6 flex max-w-[340px] flex-col gap-3" onSubmit={(e) => { e.preventDefault(); reveal(answer) }}>
              <input key={index} autoFocus value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder={label} aria-label={label} lang={language} autoComplete="off" autoCapitalize="off" spellCheck={false} className="lf-option w-full px-4 py-3 text-center text-lg font-bold" />
              <button type="submit" className="lf-btn">{t('review_check')}</button>
              <button type="button" onClick={() => reveal('')} className="py-1 text-sm underline" style={{ color: 'var(--muted)' }}>{t('review_dont_know')}</button>
            </form>
          ) : (
            <>
              <div className="mt-4 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                {mode === 'escribir' && (
                  <p role="status" className="mb-2 text-sm font-bold" style={{ color: verdict === 'right' ? COLORS.stateKnown : verdict === 'wrong' ? COLORS.stateNew : COLORS.stateLearning }}>{t(VERDICT[verdict])}</p>
                )}
                <p className="text-2xl font-extrabold" lang={language}><Word word={current.word} gender={current.gender} /></p>
                {current.pinyin && <p className="text-lg">{current.pinyin}</p>}
                <p className="mb-2 text-base" style={{ color: 'var(--muted)' }}>{current.translation}</p>
                <ListenButton word={current.word} language={language} />
              </div>
              <p className="mt-5 text-sm" style={{ color: 'var(--muted)' }}>{mode === 'escribir' ? '¿Cuánto te costó?' : '¿La sabías?'}</p>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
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
