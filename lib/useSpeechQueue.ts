'use client'

import { useEffect, useRef, useState } from 'react'

const LANG: Record<string, string> = { fr: 'fr-FR', zh: 'zh-CN', en: 'en-GB', de: 'de-DE', es: 'es-ES' }

// Lee frase por frase con la voz del navegador y dice cuál está sonando, para resaltarla.
export function useSpeechQueue(sentences: string[], language: string) {
  const [index, setIndex] = useState<number | null>(null)
  const run = useRef(0)
  const rate = useRef(1)

  function stop() {
    run.current++
    window.speechSynthesis?.cancel()
    setIndex(null)
  }

  function play(from: number, only = false) {
    const synth = window.speechSynthesis
    if (!synth) return
    const id = ++run.current
    synth.cancel()
    const say = (i: number) => {
      if (id !== run.current) return
      if (i >= sentences.length) return setIndex(null)
      const utterance = new SpeechSynthesisUtterance(sentences[i])
      utterance.lang = LANG[language] ?? language
      utterance.rate = 0.95 * rate.current
      utterance.onend = () => (only ? id === run.current && setIndex(null) : say(i + 1))
      utterance.onerror = () => id === run.current && setIndex(null)
      setIndex(i)
      synth.speak(utterance)
    }
    say(from)
  }

  // Al salir de la pantalla no debe seguir sonando.
  useEffect(() => () => { run.current++; window.speechSynthesis?.cancel() }, [])

  return { index, playing: index !== null, play, stop, setRate: (r: number) => { rate.current = r } }
}
