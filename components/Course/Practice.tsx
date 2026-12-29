'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { enqueue } from '@/lib/outbox'
import { markDone, useDone } from '@/components/Course/Done'
import { Heard, Options } from '@/components/Course/Items'
import { Photo } from '@/components/Shared/Photo'
import { recordAnswer, writeStore } from '@/lib/localStore'
import type { Item } from '@/lib/practice'
import type { Language } from '@/types'

export interface Finish {
  id: string
  language: Language
  words: { word: string; meaning: string; context?: string }[]
  goal: string
  photo: string
  streak: number
  next?: { id: string; title: string; photo: string }
  /** Muestra pública: al terminar se invita a crear la cuenta. */
  sample?: boolean
}

// Una pregunta a la vez. Al fallar se ve tu respuesta, la correcta y la regla de la lección.
export function Practice({ items, finish, onRule }: { items: Item[]; finish?: Finish; onRule?: () => void }) {
  const [step, setStep] = useState(0)
  const [chosen, setChosen] = useState<number>()
  const [first, setFirst] = useState<Record<string, boolean>>({})
  const [added, setAdded] = useState<number | null>()
  const [saving, setSaving] = useState(false)
  const done = useDone()
  const router = useRouter()
  const item = items[step]
  const right = Object.values(first).filter(Boolean).length
  const wrong = chosen !== undefined && chosen !== item?.correct_index

  function choose(i: number) {
    setChosen(i)
    const ok = i === item.correct_index
    if (!(item.key in first)) {
      setFirst({ ...first, [item.key]: ok })
      recordAnswer(item, ok)
    }
  }

  async function complete() {
    if (!finish) return
    setSaving(true)
    if (!done.includes(finish.id)) void enqueue({ type: 'study', kind: 'lesson' })
    markDone(finish.id, true)
    writeStore(`lf-lesson-day-${finish.language}`, { day: new Date().toLocaleDateString('en-CA'), id: finish.id })
    setAdded(await enqueue({ type: 'words', language: finish.language, words: finish.words }))
    router.refresh()
    window.scrollTo(0, 0)
  }

  if (added !== undefined && finish) return <FinishScreen finish={finish} added={added} right={right} total={Object.keys(first).length} />

  if (!item)
    return (
      <div className="lf-panel text-center">
        {items.length > 0 && <p className="text-xl font-extrabold">{right} de {items.length} a la primera</p>}
        {finish && <p className="mb-4 mt-1 text-base" style={{ color: 'var(--muted)' }}>Al terminar, las palabras de la lección pasan a tu repaso.</p>}
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          {finish ? <button type="button" className="lf-btn" disabled={saving} onClick={complete}>{saving ? 'Guardando…' : 'Terminar lección'}</button> : <Link href="/course" className="lf-btn">Volver al curso</Link>}
          {items.length > 0 && <button type="button" className="lf-btn lf-btn-soft" onClick={() => { setStep(0); setFirst({}) }}>Repetir las preguntas</button>}
        </div>
        {finish && !finish.sample && done.includes(finish.id) && <button type="button" className="mt-3 text-sm underline" onClick={() => markDone(finish.id, false)}>Desmarcar como terminada</button>}
      </div>
    )

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="lf-meter flex-1"><i style={{ width: `${(100 * (step + (chosen === undefined ? 0 : 1))) / items.length}%` }} /></div>
        <b className="text-sm">{step + 1}/{items.length}</b>
      </div>
      <h2 className="mb-4 text-xl font-extrabold">{item.question}</h2>
      <Heard item={item} />
      <Options item={item} chosen={chosen} reveal={chosen !== undefined} onChoose={choose} />
      <div aria-live="polite">
        {wrong && item.rule && (
          <div className="mt-4 rounded-2xl p-4" style={{ background: 'var(--accent-soft)' }}>
            <b className="block">{item.rule.title}</b>
            {item.rule.example && <p className="mt-1">{item.rule.example}</p>}
            {onRule && item.key.includes('-g') && <button type="button" onClick={onRule} className="mt-1 text-sm font-bold underline" style={{ color: 'var(--accent)' }}>Ver la gramática</button>}
          </div>
        )}
        {wrong && <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>Quedó en «Mis errores» para repasarla.</p>}
      </div>
      {chosen !== undefined && (
        <div className="mt-5 flex flex-wrap gap-3">
          {wrong && <button type="button" className="lf-btn lf-btn-soft flex-1" onClick={() => setChosen(undefined)}>Intentar otra vez</button>}
          <button type="button" autoFocus className="lf-btn flex-1" onClick={() => { setStep(step + 1); setChosen(undefined) }}>Continuar</button>
        </div>
      )}
    </div>
  )
}

function FinishScreen({ finish, added, right, total }: { finish: Finish; added: number | null; right: number; total: number }) {
  const stats = [
    ...(total ? [[`${right}/${total}`, 'a la primera']] : []),
    ...(added === null ? [] : [[String(added), added === 1 ? 'palabra nueva' : 'palabras nuevas']]),
    ...(finish.sample ? [] : [[String(finish.streak), finish.streak === 1 ? 'día de racha' : 'días de racha']]),
  ]
  return (
    <div className="mx-auto max-w-[560px] text-center">
      <div className="relative mb-10">
        <Photo src={finish.photo} sizes="560px" className="h-[180px] w-full rounded-3xl object-cover" />
        <span className="lf-completion-icon absolute -bottom-7 left-1/2 -ml-8 flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-white text-2xl" style={{ background: 'var(--lime)', color: 'var(--accent-strong)' }} aria-hidden="true">✓</span>
      </div>
      <h2 className="text-2xl font-extrabold">Lección terminada</h2>
      <p style={{ color: 'var(--muted)' }}>{finish.goal}</p>
      {stats.length > 0 && (
        <div className="mt-4 flex gap-2">
          {stats.map(([value, label]) => (
            <div key={label} className="flex-1 rounded-2xl py-3" style={{ background: 'var(--accent-soft)' }}>
              <b className="block text-xl">{value}</b>
              <small className="text-xs" style={{ color: 'var(--muted)' }}>{label}</small>
            </div>
          ))}
        </div>
      )}
      {finish.sample ? (
        <>
          <p className="mt-5">Crea tu cuenta y sigue desde aquí: lo que hiciste en esta lección se guarda en ella.</p>
          <Link href="/register" className="lf-btn mt-4">Crear mi cuenta</Link>
        </>
      ) : (
        <>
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
              <Photo src={finish.next.photo} sizes="76px" className="lf-thumb !shadow-none" />
              <span className="flex-1">
                <small className="block text-xs" style={{ color: 'var(--muted)' }}>Sigue</small>
                <b>{finish.next.title}</b>
              </span>
              <span className="lf-round" style={{ background: 'var(--lime)' }} aria-hidden="true">→</span>
            </Link>
          )}
          <Link href="/today" className="lf-btn mt-4 w-full">Volver a Hoy</Link>
        </>
      )}
    </div>
  )
}
