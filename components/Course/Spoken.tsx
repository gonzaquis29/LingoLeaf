'use client'

import { useState, useTransition } from 'react'
import { saveWord } from '@/app/actions/vocabulary'
import { ListenButton } from '@/components/Audio/ListenButton'
import { speak } from '@/lib/speech'
import { findRecording } from '@/lib/audio'
import { useSpeechQueue } from '@/lib/useSpeechQueue'
import { Icon } from '@/components/Shared/Icon'
import { shuffledOrder } from '@/lib/shuffle'
import { COLORS } from '@/lib/theme'
import type { Language } from '@/types'
import type { RealSentence } from '@/lib/course'

const pill = { background: COLORS.mossSoft, color: COLORS.ink }

// Diálogo o audio de escucha. La voz es la del navegador (sintética), no una grabación.
export function Lines({ lines, language, hidden, locked }: { lines: string[][]; language: Language; hidden?: boolean; locked?: boolean }) {
  const [show, setShow] = useState(!hidden)
  const [translate, setTranslate] = useState(!hidden)
  const player = useSpeechQueue(lines.map(([, said]) => said), language)
  const people = [...new Set(lines.map(([who]) => who))]

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
        <button type="button" className="lf-btn lf-btn-soft !px-4 !py-2 !text-sm" onClick={() => (player.playing ? player.stop() : player.play(0))}>
          {player.playing ? '■ Parar' : '▶ Escuchar todo'}
        </button>
        {!locked && (
          <button type="button" className="underline" onClick={() => setShow((s) => !s)}>
            {show ? 'Ocultar texto' : 'Ver transcripción'}
          </button>
        )}
        {show && lines.some((l) => l[2]) && (
          <button type="button" className="underline" onClick={() => setTranslate((s) => !s)}>
            {translate ? 'Ocultar traducción' : 'Ver traducción'}
          </button>
        )}
      </div>
      <p className="mt-1 text-[11px]" style={{ color: COLORS.muted }}>Voz sintética de tu navegador.</p>
      {show && (
        <ul className="mt-2 flex flex-col">
          {lines.map(([who, said, translation], i) => (
            <li key={i} className="flex items-start gap-3 rounded-2xl p-3" style={{ background: player.index === i ? 'var(--accent-soft)' : undefined }}>
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-extrabold" style={people.indexOf(who) % 2 ? { background: 'var(--lime)', color: 'var(--accent-strong)' } : { background: 'var(--accent)', color: '#fff' }}>
                {who.charAt(0)}
              </span>
              <div className="min-w-0 flex-1">
                <small className="block text-xs font-bold" style={{ color: COLORS.muted }}>{who}</small>
                <p className="text-lg font-semibold leading-snug" lang={language}>{said}</p>
                {translate && <p className="text-sm" style={{ color: COLORS.muted }}>{translation}</p>}
              </div>
              <button type="button" aria-label="Escuchar" className="lf-round" onClick={() => player.play(i, true)}>
                <Icon name="speaker" size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export interface CourseWord {
  word: string
  meaning: string
  pinyin?: string
}

export function WordList({ words, language }: { words: CourseWord[]; language: Language }) {
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState(false)
  const [pending, start] = useTransition()

  function saveAll() {
    start(async () => {
      for (const w of words) {
        const result = await saveWord({ word: w.word, translation: w.meaning, language })
        if (result.error) return setError(true)
      }
      setSaved(true)
    })
  }

  return (
    <div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {words.map((w) => (
          <li key={w.word} className="lf-panel flex flex-wrap items-center justify-between gap-2" style={{ padding: '10px 14px' }}>
            <span className="text-sm">
              <b className="text-base">{w.word}</b> {w.pinyin && <i>{w.pinyin}</i>} <span style={{ color: COLORS.muted }}>{w.meaning}</span>
            </span>
            <ListenButton word={w.word} language={language} />
          </li>
        ))}
      </ul>
      <button type="button" disabled={pending || saved} onClick={saveAll} className="mt-3 rounded-full px-4 py-2 text-xs font-bold disabled:opacity-60" style={pill}>
        {saved ? '✓ En tu repaso' : pending ? 'Guardando…' : 'Añadir todas a mi repaso'}
      </button>
      {error && <span className="ml-2 text-xs">No se pudo guardar. Inténtalo otra vez.</span>}
    </div>
  )
}

// Escucha una palabra (hablante real si hay grabación) y elige cuál es.
export function ListenAndChoose({ id, words, language }: { id: string; words: CourseWord[]; language: Language }) {
  const order = shuffledOrder(`${id}-listen`, words.length).slice(0, 8)
  const [step, setStep] = useState(0)
  const [chosen, setChosen] = useState<string | null>(null)
  const [right, setRight] = useState(0)
  if (words.length < 4) return null
  if (step >= order.length)
    return (
      <p className="text-sm">
        Resultado: {right} de {order.length}.{' '}
        <button type="button" className="underline" onClick={() => { setStep(0); setRight(0) }}>Repetir</button>
      </p>
    )
  const target = words[order[step]]
  const options = [target, ...shuffledOrder(`${id}-${step}`, words.length).map((i) => words[i]).filter((w) => w !== target).slice(0, 3)]

  async function play() {
    try {
      const recording = await findRecording(target.word, language)
      if (recording) return void (await new Audio(recording.url).play())
    } catch {
      // sin grabación o sin red: voz del navegador
    }
    speak(target.word, language)
  }

  return (
    <div>
      <button type="button" onClick={play} className="rounded-full px-4 py-2 text-sm font-bold" style={pill}>▶ Escuchar ({step + 1}/{order.length})</button>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {shuffledOrder(`${id}-o${step}`, options.length).map((i) => (
          <button
            key={options[i].word}
            type="button"
            disabled={chosen !== null}
            onClick={() => { setChosen(options[i].word); if (options[i] === target) setRight((r) => r + 1) }}
            className="lf-option px-3 py-3 text-base font-semibold"
            style={{ background: chosen === null ? '#fff' : options[i] === target ? COLORS.stateKnownSoft : chosen === options[i].word ? COLORS.stateNewSoft : '#fff' }}
          >
            {options[i].word}
          </button>
        ))}
      </div>
      {chosen !== null && (
        <p className="mt-2 text-sm">
          {target.word}: {target.meaning}{' '}
          <button type="button" className="ml-2 font-bold underline" onClick={() => { setStep((s) => s + 1); setChosen(null) }}>Siguiente</button>
        </p>
      )}
    </div>
  )
}

// Frases de Tatoeba leídas por personas. Cada una lleva su autor y su licencia.
export function RealSentences({ sentences }: { sentences: RealSentence[] }) {
  const [shown, setShown] = useState<number[]>([])
  return (
    <ul className="flex flex-col gap-2">
      {sentences.map((s) => (
        <li key={s.id} className="lf-panel" style={{ padding: '12px 14px' }}>
          <div className="flex items-start gap-3">
            <button type="button" aria-label="Escuchar" className="shrink-0 rounded-full px-3 py-1.5 text-xs font-bold" style={pill} onClick={() => void new Audio(s.audio).play().catch(() => {})}>
              ▶
            </button>
            <div>
              <p className="text-[15px]">{s.text}</p>
              {shown.includes(s.id) ? (
                <p className="text-xs" style={{ color: COLORS.muted }}>{s.translation}{s.language === 'en' && ' (en inglés)'}</p>
              ) : (
                <button type="button" className="text-xs underline" onClick={() => setShown((x) => [...x, s.id])}>Ver traducción</button>
              )}
              <a className="block text-[10.5px] underline" style={{ color: COLORS.muted }} href={`https://tatoeba.org/sentences/show/${s.id}`} target="_blank" rel="noreferrer">
                Voz: {s.voice} ({s.license}) · texto: {s.by}, Tatoeba (CC BY 2.0 FR)
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
