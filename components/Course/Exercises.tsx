'use client'

import { useState } from 'react'
import { checkAnswer, isRight, type Verdict } from '@/lib/answer'
import { VERDICT } from '@/components/Course/Ask'
import { useCompleted } from '@/components/Course/Flow'
import { SayButtons } from '@/components/Course/Items'
import { t } from '@/lib/i18n/t'
import { withArticle } from '@/lib/article'
import { findRecording } from '@/lib/audio'
import { SLOW, speak } from '@/lib/voice'
import { shuffledOrder } from '@/lib/shuffle'
import { VoiceNotice } from '@/components/Audio/VoiceNotice'
import type { CourseWord } from '@/components/Course/Spoken'
import type { Language } from '@/types'

export interface Phrase {
  text: string
  meaning: string
  parts: string[]
}

export async function playWord(word: string, language: Language, slow = false) {
  try {
    const recording = await findRecording(word, language)
    if (recording) {
      const audio = new Audio(recording.url)
      if (slow) audio.playbackRate = SLOW
      return void (await audio.play())
    }
  } catch {
    // sin grabación o sin red: voz del dispositivo
  }
  speak(word, language, slow)
}

// Al terminar un ejercicio: cuántas salieron bien y la opción de repetirlo.
function Score({ right, total, onAgain }: { right: number; total: number; onAgain: () => void }) {
  return (
    <div className="lf-panel text-center">
      <p className="mb-3 text-lg font-bold">{right} de {total}</p>
      <button type="button" className="lf-btn lf-btn-soft" onClick={onAgain}>Repetir</button>
    </div>
  )
}

function Result({ right, children }: { right: boolean; children: React.ReactNode }) {
  return <p role="status" className="mt-3 rounded-xl px-3 py-2 text-base font-semibold" style={{ background: right ? 'var(--ok-soft)' : 'var(--bad-soft)' }}>{children}</p>
}

// Se ve la traducción y se arma la frase tocando las piezas en orden.
export function BuildSentence({ phrases, language }: { phrases: Phrase[]; language: Language }) {
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState(0)
  const completed = useCompleted()
  if (step >= phrases.length) return <Score right={score} total={phrases.length} onAgain={() => { setStep(0); setScore(0) }} />
  const phrase = phrases[step]
  const join = (ids: number[]) => ids.map((i) => phrase.parts[i]).join(language === 'zh' ? '' : ' ')
  const right = join(picked) === join(phrase.parts.map((_, i) => i))

  return (
    <div className="lf-panel">
      <p className="text-sm" style={{ color: 'var(--muted)' }}>{step + 1} de {phrases.length}</p>
      <p className="mt-1 text-lg font-bold">{phrase.meaning}</p>
      <div className="mt-3 flex min-h-[58px] flex-wrap items-center gap-2 border-b-2 pb-2" style={{ borderColor: 'var(--line)' }} role="group" aria-label="Tu frase">
        {picked.map((i) => (
          <button key={i} type="button" disabled={checked} className="lf-option px-3 py-2 text-lg" onClick={() => setPicked(picked.filter((x) => x !== i))}>{phrase.parts[i]}</button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {shuffledOrder(phrase.text, phrase.parts.length).filter((i) => !picked.includes(i)).map((i) => (
          <button key={i} type="button" disabled={checked} className="lf-option px-3 py-2 text-lg" onClick={() => setPicked([...picked, i])}>{phrase.parts[i]}</button>
        ))}
      </div>
      {checked && <Result right={right}>{right ? '✓ Correcto' : `✗ Era: ${phrase.text}`}</Result>}
      <div className="mt-4 flex flex-wrap gap-3">
        {checked ? (
          <button type="button" className="lf-btn" onClick={() => { setStep(step + 1); setPicked([]); setChecked(false); if (step + 1 === phrases.length) completed() }}>Siguiente</button>
        ) : (
          <button type="button" className="lf-btn" disabled={picked.length !== phrase.parts.length} onClick={() => { setChecked(true); if (right) setScore(score + 1) }}>Comprobar</button>
        )}
        {checked && <SayButtons text={phrase.text} language={language} label="Oír" />}
      </div>
    </div>
  )
}

// Dictado: se escucha una palabra (con su artículo) y se escribe.
export function Dictation({ id, words, language }: { id: string; words: CourseWord[]; language: Language }) {
  const order = shuffledOrder(`${id}-dictado`, words.length).slice(0, 8)
  const [step, setStep] = useState(0)
  const [input, setInput] = useState('')
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [score, setScore] = useState(0)
  const completed = useCompleted()
  if (step >= order.length) return <Score right={score} total={order.length} onAgain={() => { setStep(0); setScore(0) }} />
  const target = words[order[step]]
  const full = withArticle(target.word, target.gender)

  return (
    <form
      className="lf-panel"
      onSubmit={(e) => {
        e.preventDefault()
        if (!verdict) {
          const result = checkAnswer(input, target.word, { pinyin: target.pinyin, gender: target.gender })
          setVerdict(result)
          if (isRight(result)) setScore(score + 1)
          return
        }
        setStep(step + 1)
        if (step + 1 === order.length) completed()
        setInput('')
        setVerdict(null)
      }}
    >
      <p className="text-sm" style={{ color: 'var(--muted)' }}>{step + 1} de {order.length}</p>
      <p className="mt-2 flex flex-wrap gap-2">
        {[false, true].map((slow) => <button key={String(slow)} type="button" className="lf-btn lf-btn-soft" onClick={() => (target.gender ? speak(full, language, slow) : playWord(target.word, language, slow))}>{slow ? 'Lento' : '▶ Escuchar'}</button>)}
      </p>
      <VoiceNotice language={language} />
      <input value={input} onChange={(e) => setInput(e.target.value)} readOnly={!!verdict} autoComplete="off" autoCapitalize="off" spellCheck={false} lang={language} aria-label="Escribe lo que oyes" placeholder={language === 'zh' ? 'Escribe en pinyin o caracteres' : 'Escribe lo que oyes'} className="lf-option mt-3 w-full px-4 py-3 text-lg" />
      {verdict && (
        <Result right={isRight(verdict)}>
          {t(VERDICT[verdict])} · {full}{target.pinyin ? ` (${target.pinyin})` : ''}: {target.meaning}
        </Result>
      )}
      <button type="submit" className="lf-btn mt-4" disabled={!verdict && !input.trim()}>{verdict ? 'Siguiente' : 'Comprobar'}</button>
    </form>
  )
}

// Se oye una palabra y se elige cuál es.
export function ListenAndChoose({ id, words, language }: { id: string; words: CourseWord[]; language: Language }) {
  const order = shuffledOrder(`${id}-listen`, words.length).slice(0, 8)
  const [step, setStep] = useState(0)
  const [chosen, setChosen] = useState<string | null>(null)
  const [right, setRight] = useState(0)
  const completed = useCompleted()
  if (step >= order.length) return <Score right={right} total={order.length} onAgain={() => { setStep(0); setRight(0) }} />
  const target = words[order[step]]
  const options = [target, ...shuffledOrder(`${id}-${step}`, words.length).map((i) => words[i]).filter((w) => w !== target).slice(0, 3)]
  return (
    <div className="lf-panel">
      <p className="text-sm" style={{ color: 'var(--muted)' }}>{step + 1} de {order.length}</p>
      <p className="mt-2 flex flex-wrap gap-2">
        {[false, true].map((slow) => <button key={String(slow)} type="button" className="lf-btn lf-btn-soft" onClick={() => playWord(target.word, language, slow)}>{slow ? 'Lento' : '▶ Escuchar'}</button>)}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {shuffledOrder(`${id}-o${step}`, options.length).map((i) => (
          <button key={options[i].word} type="button" disabled={chosen !== null} data-state={chosen === null ? undefined : options[i] === target ? 'right' : chosen === options[i].word ? 'wrong' : undefined} onClick={() => { setChosen(options[i].word); if (options[i] === target) setRight((r) => r + 1) }} className="lf-option lf-answer px-3 py-3 text-lg font-semibold">
            {options[i].word}
          </button>
        ))}
      </div>
      {chosen !== null && (
        <>
          <Result right={chosen === target.word}>{target.word}{target.pinyin ? ` (${target.pinyin})` : ''}: {target.meaning}</Result>
          <button type="button" className="lf-btn mt-4" onClick={() => { setStep(step + 1); setChosen(null); if (step + 1 === order.length) completed() }}>Siguiente</button>
        </>
      )}
    </div>
  )
}
