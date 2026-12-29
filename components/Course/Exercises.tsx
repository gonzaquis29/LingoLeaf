'use client'

import { useState } from 'react'
import { checkAnswer, type Verdict } from '@/lib/answer'
import { withArticle } from '@/lib/article'
import { findRecording } from '@/lib/audio'
import { speak } from '@/lib/voice'
import { shuffledOrder } from '@/lib/shuffle'
import { VoiceNotice } from '@/components/Audio/VoiceNotice'
import type { CourseWord } from '@/components/Course/Spoken'
import type { Language } from '@/types'

export interface Phrase {
  text: string
  meaning: string
  parts: string[]
}

export async function playWord(word: string, language: Language) {
  try {
    const recording = await findRecording(word, language)
    if (recording) return void (await new Audio(recording.url).play())
  } catch {
    // sin grabación o sin red: voz del dispositivo
  }
  speak(word, language)
}

function Result({ right, children }: { right: boolean; children: React.ReactNode }) {
  return <p role="status" className="mt-3 rounded-xl px-3 py-2 text-base font-semibold" style={{ background: right ? 'var(--ok-soft)' : 'var(--bad-soft)' }}>{children}</p>
}

// Se ve la traducción y se arma la frase tocando las piezas en orden.
export function BuildSentence({ phrases, language }: { phrases: Phrase[]; language: Language }) {
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const phrase = phrases[step % phrases.length]
  const join = (ids: number[]) => ids.map((i) => phrase.parts[i]).join(language === 'zh' ? '' : ' ')
  const right = join(picked) === join(phrase.parts.map((_, i) => i))

  return (
    <div className="lf-panel">
      <p className="text-sm" style={{ color: 'var(--muted)' }}>{(step % phrases.length) + 1} de {phrases.length}</p>
      <p className="mt-1 text-lg font-bold">{phrase.meaning}</p>
      <div className="mt-3 flex min-h-[58px] flex-wrap items-center gap-2 border-b-2 pb-2" style={{ borderColor: 'var(--line)' }} aria-label="Tu frase">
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
          <button type="button" className="lf-btn" onClick={() => { setStep(step + 1); setPicked([]); setChecked(false) }}>Siguiente</button>
        ) : (
          <button type="button" className="lf-btn" disabled={picked.length !== phrase.parts.length} onClick={() => setChecked(true)}>Comprobar</button>
        )}
        {checked && <button type="button" className="lf-btn lf-btn-soft" onClick={() => speak(phrase.text, language)}>▶ Oír</button>}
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
  const target = words[order[step % order.length]]
  const full = withArticle(target.word, target.gender)

  return (
    <form
      className="lf-panel"
      onSubmit={(e) => {
        e.preventDefault()
        if (!verdict) return setVerdict(checkAnswer(input, target.word, target.pinyin))
        setStep(step + 1)
        setInput('')
        setVerdict(null)
      }}
    >
      <p className="text-sm" style={{ color: 'var(--muted)' }}>{(step % order.length) + 1} de {order.length}</p>
      <button type="button" className="lf-btn lf-btn-soft mt-2" onClick={() => (target.gender ? speak(full, language) : playWord(target.word, language))}>▶ Escuchar</button>
      <VoiceNotice language={language} />
      <input value={input} onChange={(e) => setInput(e.target.value)} readOnly={!!verdict} autoComplete="off" autoCapitalize="off" spellCheck={false} lang={language} aria-label="Escribe lo que oyes" placeholder={language === 'zh' ? 'Escribe en pinyin o caracteres' : 'Escribe lo que oyes'} className="lf-option mt-3 w-full px-4 py-3 text-lg" />
      {verdict && (
        <Result right={verdict !== 'wrong'}>
          {verdict === 'right' ? '✓ Correcto' : verdict === 'accent' ? '✓ Casi: revisa los acentos' : '✗ No'} · {full}{target.pinyin ? ` (${target.pinyin})` : ''}: {target.meaning}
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
  if (step >= order.length)
    return (
      <div className="lf-panel text-center">
        <p className="mb-3 text-lg font-bold">{right} de {order.length}</p>
        <button type="button" className="lf-btn lf-btn-soft" onClick={() => { setStep(0); setRight(0) }}>Repetir</button>
      </div>
    )
  const target = words[order[step]]
  const options = [target, ...shuffledOrder(`${id}-${step}`, words.length).map((i) => words[i]).filter((w) => w !== target).slice(0, 3)]
  return (
    <div className="lf-panel">
      <p className="text-sm" style={{ color: 'var(--muted)' }}>{step + 1} de {order.length}</p>
      <button type="button" onClick={() => playWord(target.word, language)} className="lf-btn lf-btn-soft mt-2">▶ Escuchar</button>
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
          <button type="button" className="lf-btn mt-4" onClick={() => { setStep(step + 1); setChosen(null) }}>Siguiente</button>
        </>
      )}
    </div>
  )
}
