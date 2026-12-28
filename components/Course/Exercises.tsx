'use client'

import { useState } from 'react'
import { checkAnswer, type Verdict } from '@/lib/answer'
import { findRecording } from '@/lib/audio'
import { speak } from '@/lib/speech'
import { shuffledOrder } from '@/lib/shuffle'
import { COLORS } from '@/lib/theme'
import type { CourseWord } from '@/components/Course/Spoken'
import type { Language } from '@/types'

export interface Phrase {
  text: string
  meaning: string
  parts: string[]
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
      <p className="text-xs font-bold" style={{ color: COLORS.muted }}>{(step % phrases.length) + 1} de {phrases.length}</p>
      <p className="mt-1 font-semibold">{phrase.meaning}</p>
      <div className="mt-3 flex min-h-[52px] flex-wrap items-center gap-2 border-b-2 pb-2" style={{ borderColor: 'var(--line)' }}>
        {picked.map((i) => (
          <button key={i} type="button" disabled={checked} className="lf-option px-3 py-2" onClick={() => setPicked(picked.filter((x) => x !== i))}>{phrase.parts[i]}</button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {shuffledOrder(phrase.text, phrase.parts.length).filter((i) => !picked.includes(i)).map((i) => (
          <button key={i} type="button" disabled={checked} className="lf-option px-3 py-2" onClick={() => setPicked([...picked, i])}>{phrase.parts[i]}</button>
        ))}
      </div>
      {checked && (
        <p role="status" className="mt-3 rounded-xl px-3 py-2 text-sm font-semibold" style={{ background: right ? COLORS.stateKnownSoft : COLORS.stateNewSoft }}>
          {right ? '✓ Correcto' : `✗ Era: ${phrase.text}`}
        </p>
      )}
      <div className="mt-4 flex gap-3">
        {checked ? (
          <button type="button" className="lf-btn" onClick={() => { setStep(step + 1); setPicked([]); setChecked(false) }}>Siguiente</button>
        ) : (
          <button type="button" className="lf-btn" disabled={picked.length !== phrase.parts.length} onClick={() => setChecked(true)}>Comprobar</button>
        )}
        <button type="button" className="lf-btn lf-btn-soft" onClick={() => speak(phrase.text, language)}>▶ Oír</button>
      </div>
    </div>
  )
}

// Dictado: se escucha una palabra y se escribe.
export function Dictation({ id, words, language }: { id: string; words: CourseWord[]; language: Language }) {
  const order = shuffledOrder(`${id}-dictado`, words.length).slice(0, 8)
  const [step, setStep] = useState(0)
  const [input, setInput] = useState('')
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const target = words[order[step % order.length]]

  async function play() {
    try {
      const recording = await findRecording(target.word, language)
      if (recording) return void (await new Audio(recording.url).play())
    } catch {
      // sin grabación o sin red: voz del navegador
    }
    speak(target.word, language)
  }

  function next() {
    setStep(step + 1)
    setInput('')
    setVerdict(null)
  }

  return (
    <form
      className="lf-panel"
      onSubmit={(e) => {
        e.preventDefault()
        if (verdict) next()
        else setVerdict(checkAnswer(input, target.word, target.pinyin))
      }}
    >
      <p className="text-xs font-bold" style={{ color: COLORS.muted }}>{(step % order.length) + 1} de {order.length}</p>
      <button type="button" className="lf-btn lf-btn-soft mt-2" onClick={play}>🔊 Escuchar</button>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        readOnly={!!verdict}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Escribe lo que oyes"
        placeholder={language === 'zh' ? 'Escribe en pinyin o caracteres' : 'Escribe lo que oyes'}
        className="lf-option mt-3 w-full px-4 py-3 text-lg"
      />
      {verdict && (
        <p role="status" className="mt-3 rounded-xl px-3 py-2 text-sm font-semibold" style={{ background: verdict === 'wrong' ? COLORS.stateNewSoft : COLORS.stateKnownSoft }}>
          {verdict === 'right' ? '✓ Correcto' : verdict === 'accent' ? '✓ Casi: revisa los acentos' : '✗ No'} · {target.word}
          {target.pinyin ? ` (${target.pinyin})` : ''}: {target.meaning}
        </p>
      )}
      <button type="submit" className="lf-btn mt-4" disabled={!verdict && !input.trim()}>{verdict ? 'Siguiente' : 'Comprobar'}</button>
    </form>
  )
}
