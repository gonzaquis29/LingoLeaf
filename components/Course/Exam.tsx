'use client'

import { useEffect, useState } from 'react'
import { Choices } from '@/components/Course/Items'
import { Lines } from '@/components/Course/Spoken'
import { recordStudy } from '@/app/actions/course'
import { recordAnswer, readStore, useStore, writeStore } from '@/lib/localStore'
import { COLORS } from '@/lib/theme'
import type { Item } from '@/lib/practice'
import type { Language } from '@/types'

export interface ExamPart {
  skill: 'Lectura' | 'Escucha'
  title: string
  text?: string
  lines?: string[][]
  items: Item[]
}

interface Result {
  date: string
  scores: Record<string, [right: number, total: number]>
}

// Simulacro con reloj: no se corrige nada hasta entregar o hasta que se acabe el tiempo.
export function Exam({ id, language, minutes, parts }: { id: string; language: Language; minutes: number; parts: ExamPart[] }) {
  const [end, setEnd] = useState<number | null>(null)
  const [left, setLeft] = useState(minutes * 60)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [finished, setFinished] = useState(false)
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
        recordAnswer(item, right)
      }
    }
    writeStore(`lf-exam-${id}`, [...readStore<Result[]>(`lf-exam-${id}`, []), { date: new Date().toLocaleDateString('es'), scores }].slice(-10))
    setFinished(true)
    void recordStudy(15)
    window.scrollTo({ top: 0 })
  }

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.round((end - Date.now()) / 1000))
      setLeft(seconds)
      if (seconds === 0) finish()
    }, 1000)
    return () => clearInterval(timer)
  })

  const summary = (result: Result) =>
    Object.entries(result.scores).map(([skill, [right, total]]) => `${skill} ${Math.round((100 * right) / total)} % (${right}/${total})`).join(' · ')

  return (
    <div className="mt-6">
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
      {end === null ? (
        <button type="button" className="rounded-full px-6 py-3 text-sm font-bold text-white" style={{ background: COLORS.ink }} onClick={() => setEnd(Date.now() + minutes * 60000)}>
          Empezar ({minutes} minutos)
        </button>
      ) : (
        <>
          {running && (
            <p className="sticky top-[68px] z-10 -mx-2 rounded-lg bg-white px-2 py-2 text-sm font-bold" role="timer">
              Tiempo: {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
            </p>
          )}
          {parts.map((part) => (
            <section key={part.title} className="mt-8">
              <h2 className="font-jakarta mb-2 text-lg font-bold">{part.skill}: {part.title}</h2>
              {part.text && <p className="whitespace-pre-line text-[15px] leading-7">{part.text}</p>}
              {part.lines && <Lines lines={part.lines} language={language} hidden locked={!finished} />}
              <div className="mt-4 flex flex-col gap-4">
                {part.items.map((item) => (
                  <Choices key={item.key} item={item} chosen={answers[item.key]} reveal={finished} onChoose={(i) => setAnswers((a) => ({ ...a, [item.key]: i }))} />
                ))}
              </div>
            </section>
          ))}
          <div className="mt-8 text-center">
            {finished ? (
              <button type="button" className="text-sm underline" onClick={() => { setEnd(null); setFinished(false); setAnswers({}); setLeft(minutes * 60) }}>
                Volver a empezar
              </button>
            ) : (
              <button type="button" className="rounded-full px-6 py-3 text-sm font-bold text-white" style={{ background: COLORS.ink }} onClick={finish}>
                Entregar
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
