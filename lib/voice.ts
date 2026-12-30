'use client'

import { useSyncExternalStore } from 'react'

const LANG: Record<string, string> = { fr: 'fr-FR', zh: 'zh-CN', en: 'en-GB', de: 'de-DE', es: 'es-ES' }

const voicesOf = (language: string) => (typeof window === 'undefined' ? [] : (window.speechSynthesis?.getVoices() ?? [])).filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(language))

// La mejor voz instalada: las «naturales» o «mejoradas» suenan mucho mejor que la que sale por defecto.
function bestVoice(language: string) {
  const score = (v: SpeechSynthesisVoice) => (/natural|neural|enhanced|premium|siri/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (v.lang.replace('_', '-') === LANG[language] ? 1 : 0)
  return voicesOf(language).sort((a, b) => score(b) - score(a))[0]
}

export function utter(text: string, language: string, rate = 0.95) {
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = LANG[language] ?? language
  const voice = bestVoice(language)
  if (voice) utterance.voice = voice
  utterance.rate = rate
  return utterance
}

export const SLOW = 0.65
export function speak(text: string, language: string, slow = false) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utter(text, language, slow ? SLOW : undefined))
}

// Las voces cargan un momento después de abrir la página; se avisa solo si al final falta la del idioma.
let settled = false
function subscribe(cb: () => void) {
  const done = () => { settled = true; cb() }
  window.speechSynthesis?.addEventListener('voiceschanged', cb)
  const timer = setTimeout(done, 2500)
  return () => {
    clearTimeout(timer)
    window.speechSynthesis?.removeEventListener('voiceschanged', cb)
  }
}
export const useVoiceMissing = (language: string) => useSyncExternalStore(subscribe, () => settled && voicesOf(language).length === 0, () => false)
