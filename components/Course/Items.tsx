'use client'

import { useState } from 'react'
import { shuffledOrder } from '@/lib/shuffle'
import { recordAnswer } from '@/lib/localStore'
import { speak, useVoiceMissing } from '@/lib/voice'
import type { Item } from '@/lib/practice'

export function PlayButton({ src, label = 'Escuchar' }: { src: string; label?: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className="inline-flex items-center gap-2">
      <button type="button" className="lf-btn lf-btn-soft !px-4 !py-2" onClick={() => new Audio(src).play().then(() => setFailed(false), () => setFailed(true))}>▶ {label}</button>
      {failed && <span role="status" className="text-xs">No se pudo reproducir.</span>}
    </span>
  )
}

// Crédito de una voz o foto, a un toque para no llenar la pantalla.
export function Credit({ children, light }: { children: React.ReactNode; light?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <span className="text-xs" style={{ color: light ? '#fff' : 'var(--muted)' }}>
      <button type="button" aria-expanded={open} aria-label="Ver autoría y licencia" onClick={() => setOpen(!open)} className="h-8 w-8 text-sm">ⓘ</button>
      {open && children}
    </span>
  )
}

// Lo que hay que oír para responder: una grabación o la voz del dispositivo.
export function Heard({ item }: { item: Item }) {
  const missing = useVoiceMissing(item.language)
  if (item.audio) return <p className="mb-3"><PlayButton src={item.audio} /> {item.credit && <Credit>{item.credit}</Credit>}</p>
  if (!item.say) return null
  // Sin voz en este aparato la pregunta se vuelve de lectura, en vez de quedar sin respuesta posible.
  if (missing) return <p className="mb-3 rounded-2xl p-3 text-base" style={{ background: 'var(--accent-soft)' }}><span lang={item.language}>{item.say}</span><small className="block" style={{ color: 'var(--muted)' }}>Tu dispositivo no tiene voz en este idioma: léelo.</small></p>
  return <p className="mb-3"><button type="button" className="lf-btn lf-btn-soft !px-4 !py-2" onClick={() => speak(item.say!, item.language)}>▶ Escuchar</button></p>
}

export function Options({ item, chosen, reveal, onChoose }: { item: Item; chosen?: number; reveal: boolean; onChoose: (i: number) => void }) {
  return (
    <div className="flex flex-col gap-2">
      {shuffledOrder(item.key, item.options.length).map((i) => {
        const state = reveal && i === item.correct_index ? 'right' : reveal && chosen === i ? 'wrong' : chosen === i ? 'picked' : undefined
        return (
          <button key={i} type="button" disabled={reveal} aria-pressed={chosen === i} data-state={state} onClick={() => onChoose(i)} className="lf-option lf-answer flex items-center justify-between gap-3 px-4 py-3 text-left text-base font-semibold">
            <span>{item.options[i]}</span>
            {(state === 'right' || state === 'wrong') && <span className="shrink-0 text-xs font-extrabold">{state === 'right' ? '✓ Correcta' : '✗ Tu respuesta'}</span>}
          </button>
        )
      })}
    </div>
  )
}

export function Choices(props: { item: Item; chosen?: number; reveal: boolean; onChoose: (i: number) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-base font-bold">{props.item.question}</legend>
      <Heard item={props.item} />
      <Options {...props} />
    </fieldset>
  )
}

// Cada pregunta se corrige al elegir; los fallos quedan en «Mis errores».
export function ItemQuiz({ items, onFinish, single }: { items: Item[]; onFinish?: () => void; single?: boolean }) {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [counted, setCounted] = useState(false)
  const [at, setAt] = useState(0)
  if (!items.length) return null
  const done = items.filter((i) => answers[i.key] !== undefined)
  const right = done.filter((i) => answers[i.key] === i.correct_index).length
  return (
    <div className="mt-4 flex flex-col gap-6">
      {(single ? [items[at]] : items).map((item) => (
        <Choices
          key={item.key}
          item={item}
          chosen={answers[item.key]}
          reveal={answers[item.key] !== undefined}
          onChoose={(i) => {
            setAnswers({ ...answers, [item.key]: i })
            recordAnswer(item, i === item.correct_index)
            if (done.length + 1 === items.length && !counted) {
              setCounted(true)
              onFinish?.()
            }
          }}
        />
      ))}
      {single && answers[items[at].key] !== undefined && at < items.length - 1 && <button type="button" className="lf-btn self-start" onClick={() => setAt(at + 1)}>Siguiente</button>}
      <p role="status" className="text-sm" style={{ color: 'var(--muted)' }}>
        {done.length === items.length ? `Resultado: ${right} de ${items.length}.` : `Respondidas ${done.length} de ${items.length}.`}
        {done.length === items.length && <button type="button" className="ml-3 underline" onClick={() => { setAnswers({}); setAt(0) }}>Repetir</button>}
      </p>
    </div>
  )
}
