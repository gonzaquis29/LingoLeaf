'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Choices } from '@/components/Course/Items'
import { Lines } from '@/components/Course/Spoken'
import { enqueue } from '@/lib/outbox'
import { recordAnswer, readStore, useStore, writeStore } from '@/lib/localStore'
import type { Item } from '@/lib/practice'
import type { Language } from '@/types'

export interface ExamPart {
  skill: 'Lectura' | 'Escucha' | 'Lengua'
  title: string
  text?: string
  lines?: string[][]
  items: Item[]
}

interface Result {
  at?: number
  date: string
  scores: Record<string, [right: number, total: number]>
}

// Práctica con reloj: no se corrige nada hasta entregar o hasta que se acabe el tiempo.
export function Exam({ id, language, minutes, parts, can }: { id: string; language: Language; minutes: number; parts: ExamPart[]; can?: string[] }) {
  // El intento en curso se guarda: recargar o salir no lo pierde, y el reloj sigue corriendo.
  const runKey = `lf-examrun-${id}`
  const run = useStore<{ end: number; answers: Record<string, number> } | null>(runKey, null)
  const [result, setResult] = useState<Record<string, number> | null>(null)
  const [left, setLeft] = useState(minutes * 60)
  const [asking, setAsking] = useState(false)
  const finished = result !== null
  const end = run?.end ?? null
  const answers = result ?? run?.answers ?? {}
  const started = finished || end !== null
  const total = parts.reduce((n, p) => n + p.items.length, 0)
  const blanks = total - Object.keys(answers).length
  const history = useStore<Result[]>(`lf-exam-${id}`, [])
  const running = end !== null && !finished

  function finish() {
    const scores: Result['scores'] = {}
    for (const part of parts) {
      for (const item of part.items) {
        const score = (scores[part.skill] ??= [0, 0])
        const right = answers[item.key] === item.correct_index
        score[0] += right ? 1 : 0
        score[1] += 1
        // Lo que se dejó en blanco cuenta en el puntaje, pero no entra en «Mis errores».
        if (item.key in answers) recordAnswer(item, right)
      }
    }
    writeStore(`lf-exam-${id}`, [...readStore<Result[]>(`lf-exam-${id}`, []), { at: Date.now(), date: new Date().toLocaleDateString('es'), scores }].slice(-10))
    setResult(answers)
    setAsking(false)
    writeStore(runKey, null)
    void enqueue({ type: 'study', kind: 'exam' })
    window.scrollTo({ top: 0 })
  }

  useEffect(() => {
    if (!running) return
    const tick = () => {
      const seconds = Math.max(0, Math.round((end - Date.now()) / 1000))
      setLeft(seconds)
      if (seconds === 0) finish()
    }
    const first = setTimeout(tick, 0)
    const timer = setInterval(tick, 1000)
    return () => {
      clearTimeout(first)
      clearInterval(timer)
    }
  })

  const summary = (result: Result) =>
    Object.entries(result.scores).map(([skill, [right, total]]) => `${skill} ${Math.round((100 * right) / total)} % (${right}/${total})`).join(' · ')

  const last = finished ? Object.values(history.at(-1)?.scores ?? {}) : []
  const pct = last.length ? Math.round((100 * last.reduce((n, s) => n + s[0], 0)) / last.reduce((n, s) => n + s[1], 0)) : 0

  return (
    <div className="mt-6">
      {finished && can && (
        <section className="mb-6 rounded-[22px] p-6" style={{ background: pct >= 80 ? 'var(--ok-soft)' : 'var(--warn-soft)' }}>
          <p className="text-3xl font-extrabold">{pct} %</p>
          <h2 className="text-xl font-extrabold">{pct >= 80 ? 'Unidad aprobada. Ya puedes:' : 'Todavía no: se aprueba con 80 %'}</h2>
          {pct >= 80
            ? <ul className="mt-2 flex flex-col gap-1">{can.map((c) => <li key={c}>✓ {c}</li>)}</ul>
            : <p className="mt-1 max-w-[60ch]">Abajo están las respuestas correctas. Lo que fallaste quedó en «Mis errores»: repásalo dos días y vuelve a intentarlo.</p>}
          <Link href={pct >= 80 ? '/course' : '/mistakes'} className="lf-btn mt-4">{pct >= 80 ? 'Seguir el curso' : 'Ir a Mis errores'}</Link>
        </section>
      )}
      {history.length > 0 && !running && (
        <div className="mb-5 text-sm">
          <b>{finished ? 'Tu resultado' : 'Intentos anteriores'}</b>
          <ul>
            {[...history].reverse().slice(0, finished ? 5 : 3).map((r, i) => (
              <li key={i}>{r.date}: {summary(r)}</li>
            ))}
          </ul>
        </div>
      )}
      {!started ? (
        <button type="button" className="lf-btn" onClick={() => { setLeft(minutes * 60); writeStore(runKey, { end: Date.now() + minutes * 60000, answers: {} }) }}>
          Empezar ({minutes} minutos)
        </button>
      ) : (
        <>
          {running && (
            <p className="lf-timer sticky z-10 -mx-2 rounded-lg bg-white px-2 py-2 text-base font-bold" role="timer">
              Tiempo: {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
            </p>
          )}
          {parts.map((part) => (
            <section key={part.title} className="mt-8">
              <h2 className="mb-2 text-xl font-extrabold">{part.skill}: {part.title}</h2>
              {part.text && <p lang={language} className="whitespace-pre-line text-lg leading-8">{part.text}</p>}
              {part.lines && <Lines lines={part.lines} language={language} hidden locked={!finished} />}
              <div className="mt-4 flex flex-col gap-4">
                {part.items.map((item) => (
                  <Choices key={item.key} item={item} chosen={answers[item.key]} reveal={finished} onChoose={(i) => end !== null && writeStore(runKey, { end, answers: { ...answers, [item.key]: i } })} />
                ))}
              </div>
            </section>
          ))}
          <div className="mt-8 text-center">
            {finished ? (
              <button type="button" className="lf-btn lf-btn-soft" onClick={() => { setResult(null); setLeft(minutes * 60) }}>
                Volver a empezar
              </button>
            ) : asking ? (
              <div role="alertdialog" aria-label="Confirmar entrega" className="lf-panel">
                <p className="mb-3 font-bold">{blanks === 1 ? 'Te falta 1 pregunta sin responder.' : `Te faltan ${blanks} preguntas sin responder.`} ¿Entregar así?</p>
                <div className="flex justify-center gap-3">
                  <button type="button" className="lf-btn lf-btn-soft" onClick={() => setAsking(false)}>Seguir respondiendo</button>
                  <button type="button" className="lf-btn" onClick={finish}>Entregar</button>
                </div>
              </div>
            ) : (
              <button type="button" className="lf-btn" onClick={() => (blanks ? setAsking(true) : finish())}>
                Entregar
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
