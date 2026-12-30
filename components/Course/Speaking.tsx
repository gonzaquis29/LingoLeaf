'use client'

import { useEffect, useRef, useState } from 'react'
import { useCompleted } from '@/components/Course/Flow'
import { SayButtons } from '@/components/Course/Items'
import { VoiceNotice } from '@/components/Audio/VoiceNotice'
import { useStore, writeStore } from '@/lib/localStore'
import type { Language } from '@/types'

// Escuchar, grabarse y comparar. La grabación vive solo en esta pantalla: no se envía ni se guarda.
export function Speaking({ phrases, language }: { phrases: { text: string; meaning: string; pinyin?: string }[]; language: Language }) {
  const [at, setAt] = useState(0)
  const [state, setState] = useState<'idle' | 'recording' | 'denied'>('idle')
  const [url, setUrl] = useState('')
  const recorder = useRef<MediaRecorder | null>(null)
  const [spoken, setSpoken] = useState<number[]>([])
  const completed = useCompleted()
  const phrase = phrases[at]

  // Dicha en voz alta, grabada o no. Con todas, el ejercicio queda hecho.
  function said() {
    if (spoken.includes(at)) return
    setSpoken([...spoken, at])
    if (spoken.length + 1 === phrases.length) completed()
  }

  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])
  useEffect(() => () => { if (recorder.current?.state === 'recording') recorder.current.stop() }, [])

  async function record() {
    if (state === 'recording') return recorder.current?.stop()
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const chunks: Blob[] = []
      const rec = new MediaRecorder(stream)
      rec.ondataavailable = (e) => chunks.push(e.data)
      rec.onstop = () => {
        stream.getTracks().forEach((track) => track.stop())
        setUrl(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })))
        setState('idle')
      }
      recorder.current = rec
      window.speechSynthesis?.cancel()
      rec.start()
      setUrl('')
      setState('recording')
      said()
      setTimeout(() => rec.state === 'recording' && rec.stop(), 15000)
    } catch {
      setState('denied')
    }
  }

  function go(n: number) {
    if (recorder.current?.state === 'recording') recorder.current.stop()
    setAt(n)
    setUrl('')
  }

  return (
    <div className="lf-panel">
      <p className="text-sm" style={{ color: 'var(--muted)' }}>Frase {at + 1} de {phrases.length}. Escúchala, grábate y compara.</p>
      <p className="mt-3 text-xl font-bold" lang={language}>{phrase.text}</p>
      {phrase.pinyin && <p className="text-base">{phrase.pinyin}</p>}
      <p className="text-base" style={{ color: 'var(--muted)' }}>{phrase.meaning}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {state !== 'recording' && <SayButtons text={phrase.text} language={language} label="Modelo" />}
        <button type="button" className="lf-btn" onClick={record}>{state === 'recording' ? '■ Parar' : '● Grabarme'}</button>
        {state !== 'recording' && !spoken.includes(at) && <button type="button" className="px-1 text-sm underline" onClick={said}>Ya la dije sin grabarme</button>}
        {state !== 'recording' && spoken.includes(at) && <span className="self-center text-sm font-bold" style={{ color: 'var(--accent)' }}>✓ Dicha ({spoken.length} de {phrases.length})</span>}
      </div>
      {url && <audio src={url} controls className="mt-4 w-full" aria-label="Tu grabación" />}
      {state === 'recording' && <p role="status" className="mt-3 text-sm font-bold">Grabando…</p>}
      {state === 'denied' && <p role="alert" className="mt-3 text-sm">No hay permiso para usar el micrófono. Puedes darlo en el candado junto a la dirección, o repetir la frase en voz alta sin grabarte.</p>}
      <VoiceNotice language={language} />
      <p className="text-xs" style={{ color: 'var(--muted)' }}>Tu voz no sale de este dispositivo.</p>
      <div className="mt-4 flex justify-between gap-3">
        <button type="button" className="lf-btn lf-btn-soft" disabled={at === 0} onClick={() => go(at - 1)}>← Anterior</button>
        <button type="button" className="lf-btn lf-btn-soft" disabled={at === phrases.length - 1} onClick={() => go(at + 1)}>Siguiente →</button>
      </div>
    </div>
  )
}

const CHECKS = ['Respondí a todo lo que pide la consigna.', 'Usé al menos tres palabras de la lección.', 'Revisé los verbos y que cada palabra concuerde.', 'Lo leí en voz alta y se entiende.']

// Escribir, revisarse con una lista y comparar con un texto modelo.
export function Writing({ id, task, model, language }: { id: string; task: string; model: string; language: Language }) {
  const text = useStore<string>(`lf-writing-${id}`, '')
  const [draft, setDraft] = useState<string | null>(null)
  const [checked, setChecked] = useState<number[]>([])
  const [show, setShow] = useState(false)
  const value = draft ?? text
  const completed = useCompleted()
  const ready = value.trim().length >= (language === 'zh' ? 8 : 30)
  return (
    <div className="lf-panel">
      <p className="text-base font-bold">{task}</p>
      <textarea rows={6} maxLength={3000} lang={language} value={value} onChange={(e) => setDraft(e.target.value)} onBlur={() => draft !== null && draft !== text && writeStore(`lf-writing-${id}`, draft)} aria-label="Tu texto" placeholder="Escribe aquí. Se guarda solo." className="lf-option mt-3 w-full px-4 py-3 text-lg" />
      <fieldset className="mt-3 flex flex-col gap-2 text-base">
        <legend className="mb-1 text-sm font-bold">Antes de ver el modelo, revisa:</legend>
        {CHECKS.map((c, n) => (
          <label key={c} className="flex items-start gap-3"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={checked.includes(n)} onChange={() => setChecked(checked.includes(n) ? checked.filter((x) => x !== n) : [...checked, n])} />{c}</label>
        ))}
      </fieldset>
      <button type="button" className="lf-btn mt-4" disabled={!ready} onClick={() => { setShow(!show); completed() }}>{show ? 'Ocultar el modelo' : 'Comparar con un modelo'}</button>
      {!ready && <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>Escribe un par de frases para ver el modelo.</p>}
      {show && ready && <div className="mt-4 rounded-2xl p-4" style={{ background: 'var(--accent-soft)' }}><b className="block text-sm">Una respuesta posible</b><p className="mt-1 text-lg" lang={language}>{model}</p></div>}
    </div>
  )
}
