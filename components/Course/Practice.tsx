'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { recordStudy } from '@/app/actions/course'
import { saveWords } from '@/app/actions/vocabulary'
import { useDone } from '@/components/Course/Done'
import { recordAnswer, writeRaw, writeStore } from '@/lib/localStore'
import { shuffledOrder } from '@/lib/shuffle'
import type { Item } from '@/lib/practice'
import type { Language } from '@/types'

export type PracticeItem = Item & { rule?: { title: string; example?: string } }

export interface Finish {
  id: string
  language: Language
  words: { word: string; meaning: string; context?: string }[]
  goal: string
  photo: string
  streak: number
  next?: { id: string; title: string; photo: string }
}

// Una pregunta a la vez. Al fallar se ve tu respuesta, la correcta y la regla de la lección.
export function Practice({ items, finish, onRule, children }: { items: PracticeItem[]; finish?: Finish; onRule?: () => void; children?: React.ReactNode }) {
  const [step, setStep] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [first, setFirst] = useState<Record<string, boolean>>({})
  const [ended, setEnded] = useState(false)
  const [added, setAdded] = useState<number | null>(null)
  const [pending, start] = useTransition()
  const done = useDone()
  const router = useRouter()
  const item = items[step]
  const right = Object.values(first).filter(Boolean).length

  function choose(i: number) {
    if (chosen !== null) return
    setChosen(i)
    const ok = i === item.correct_index
    setFirst((f) => (item.key in f ? f : { ...f, [item.key]: ok }))
    recordAnswer({ key: item.key, language: item.language, question: item.question, options: item.options, correct_index: item.correct_index, audio: item.audio, credit: item.credit }, ok)
  }

  function complete() {
    if (!finish) return
    writeRaw('lf-course-done', [...new Set([...done, finish.id])].filter(Boolean).join(','))
    writeStore(`lf-lesson-day-${finish.language}`, { day: new Date().toLocaleDateString('en-CA'), id: finish.id })
    start(async () => {
      const result = await saveWords(finish.words, finish.language)
      await recordStudy(10)
      setAdded(result.added)
      setEnded(true)
      router.refresh()
      window.scrollTo(0, 0)
    })
  }

  if (ended && finish) return <FinishScreen finish={finish} added={added ?? 0} right={right} total={Object.keys(first).length} />

  return (
    <div>
      {item ? (
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="lf-meter flex-1"><i style={{ width: `${(100 * (step + (chosen === null ? 0 : 1))) / items.length}%` }} /></div>
            <b className="text-sm">{step + 1}/{items.length}</b>
          </div>
          <h2 className="mb-4 text-[24px] font-extrabold leading-tight">{item.question}</h2>
          <div className="flex flex-col gap-2.5">
            {shuffledOrder(item.key, item.options.length).map((i) => {
              const good = chosen !== null && i === item.correct_index
              const bad = chosen === i && i !== item.correct_index
              return (
                <button key={i} type="button" disabled={chosen !== null} onClick={() => choose(i)} className="lf-option flex items-center justify-between gap-3 px-5 py-4 text-left text-lg font-bold" style={good ? { borderColor: 'var(--accent)', background: '#eaf7ef', color: 'var(--accent)' } : bad ? { borderColor: '#d9482f', background: '#fdeeea', color: '#a92f1b' } : undefined}>
                  <span>{item.options[i]}</span>
                  <em className="shrink-0 text-xs font-extrabold not-italic">{good ? 'Correcta' : bad ? 'Tu respuesta' : ''}</em>
                </button>
              )
            })}
          </div>
          {chosen !== null && chosen !== item.correct_index && (
            <>
              {item.rule && (
                <div className="mt-4 rounded-[18px] p-4" style={{ background: 'var(--accent-soft)' }}>
                  <b className="block">Regla: {item.rule.title}</b>
                  {item.rule.example && <p className="mt-1">{item.rule.example}</p>}
                  {onRule && <button type="button" onClick={onRule} className="mt-1 text-sm font-extrabold underline" style={{ color: 'var(--accent)' }}>Ver la regla</button>}
                </div>
              )}
              <p className="mt-3 text-center text-[13px]" style={{ color: 'var(--muted)' }}>Quedó en «Mis errores» para repasarla.</p>
            </>
          )}
          {chosen !== null && (
            <div className="mt-5 flex flex-wrap gap-3">
              {chosen !== item.correct_index && <button type="button" className="lf-btn lf-btn-soft flex-1" onClick={() => setChosen(null)}>Intentar otra vez</button>}
              <button type="button" className="lf-btn flex-1" onClick={() => { setStep(step + 1); setChosen(null) }}>Continuar</button>
            </div>
          )}
        </div>
      ) : (
        <div className="lf-panel text-center">
          {items.length > 0 && <p className="text-lg font-extrabold">{right} de {items.length} a la primera</p>}
          {items.length > 0 && <button type="button" className="text-sm underline" onClick={() => { setStep(0); setFirst({}) }}>Repetir las preguntas</button>}
          {finish ? (
            <>
              <p className="mb-3 mt-1 text-sm">Al terminar, sus palabras pasan a tu repaso.</p>
              <button type="button" className="lf-btn" disabled={pending} onClick={complete}>{pending ? 'Guardando…' : 'Terminar lección'}</button>
              {done.includes(finish.id) && <button type="button" className="mt-2 block w-full text-xs underline" onClick={() => writeRaw('lf-course-done', done.filter((x) => x && x !== finish.id).join(','))}>Desmarcar como terminada</button>}
            </>
          ) : (
            <Link href="/course" className="lf-btn mt-3">Volver al curso</Link>
          )}
        </div>
      )}
      {children}
    </div>
  )
}

function FinishScreen({ finish, added, right, total }: { finish: Finish; added: number; right: number; total: number }) {
  const stats = [
    ...(total ? [[`${right}/${total}`, 'aciertos']] : []),
    [String(added), added === 1 ? 'palabra nueva' : 'palabras nuevas'],
    [String(finish.streak), finish.streak === 1 ? 'día de racha' : 'días de racha'],
  ]
  return (
    <div className="text-center">
      <div className="relative mb-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={finish.photo} alt="" className="h-[180px] w-full rounded-3xl object-cover" />
        <span className="lf-completion-icon absolute -bottom-7 left-1/2 -ml-8 flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-white text-3xl" style={{ background: 'var(--lime)', color: 'var(--accent-strong)' }}>✓</span>
      </div>
      <h2 className="text-[30px] font-extrabold">Lección terminada</h2>
      <p style={{ color: 'var(--muted)' }}>{finish.goal}</p>
      <div className="mt-4 flex gap-2">
        {stats.map(([value, label]) => (
          <div key={label} className="flex-1 rounded-2xl py-3" style={{ background: 'var(--accent-soft)' }}>
            <b className="block text-2xl">{value}</b>
            <small style={{ color: 'var(--muted)' }}>{label}</small>
          </div>
        ))}
      </div>
      {finish.words.length > 0 && (
        <>
          <p className="mb-2 mt-5 font-extrabold">Van a tu repaso</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {finish.words.slice(0, 5).map((w) => <li key={w.word} className="lf-chip">{w.word}</li>)}
            {finish.words.length > 5 && <li className="lf-chip">+{finish.words.length - 5}</li>}
          </ul>
        </>
      )}
      {finish.next && (
        <Link href={`/course/${finish.next.id}`} className="lf-tap mt-5 flex items-center gap-4 rounded-[20px] p-3 text-left" style={{ background: 'var(--accent-soft)' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={finish.next.photo} alt="" className="lf-thumb !shadow-none" />
          <span className="flex-1">
            <small className="block" style={{ color: 'var(--muted)' }}>Sigue</small>
            <b>{finish.next.title}</b>
          </span>
          <span className="lf-round" style={{ background: 'var(--lime)' }}>▶</span>
        </Link>
      )}
      <Link href="/today" className="lf-btn mt-4 w-full">Volver al inicio</Link>
    </div>
  )
}
