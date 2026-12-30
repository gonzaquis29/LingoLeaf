'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { enqueue } from '@/lib/outbox'
import { markDone, useDone } from '@/components/Course/Done'
import { Ask } from '@/components/Course/Ask'
import { Photo } from '@/components/Shared/Photo'
import { localDay, recordAnswer, recordRule, startRules, useStore, writeStore } from '@/lib/localStore'
import { ruleOf, type Item } from '@/lib/practice'
import type { Language } from '@/types'

export interface Finish {
  id: string
  language: Language
  words: { word: string; meaning: string; context?: string }[]
  goal: string
  /** Puntos de gramática que entran al repaso. */
  rules: string[]
  /** Lo que ya sabe hacer quien la termina. */
  can?: string[]
  photo: string
  streak: number
  next?: { id: string; title: string; photo: string }
  /** Muestra pública: al terminar se invita a crear la cuenta. */
  sample?: boolean
}

const PASS = 70

// Una pregunta a la vez. La que se falla vuelve más adelante en la misma tanda, y la lección se termina
// cuando al menos siete de cada diez salieron a la primera; si no, sigue otra tanda con preguntas distintas.
export function Practice({ rounds, finish, onRule, skipped = [] }: { rounds: Item[][]; finish?: Finish; onRule?: () => void; skipped?: { title: string; open: () => void }[] }) {
  const roundKey = `lf-round-${finish?.id ?? 'check'}`
  const played = useStore<number>(roundKey, 0)
  const [run, setRun] = useState<{ round: number; queue: Item[]; at: number } | null>(null)
  const [answered, setAnswered] = useState<boolean>()
  const [first, setFirst] = useState<Record<string, boolean>>({})
  const [solved, setSolved] = useState<string[]>([])
  const [added, setAdded] = useState<number | null>()
  const [saving, setSaving] = useState(false)
  const done = useDone()
  const router = useRouter()

  const round = run?.round ?? played
  const items = rounds[round % rounds.length]
  const { queue, at } = run ?? { queue: items, at: 0 }
  const item = queue[at]
  const right = Object.values(first).filter(Boolean).length
  const pct = items.length ? Math.round((100 * right) / items.length) : 100
  const passed = pct >= PASS
  const wrong = answered === false

  function answer(ok: boolean) {
    setAnswered(ok)
    recordAnswer(item, ok)
    if (ok) setSolved([...solved, item.key])
    if (!(item.key in first)) {
      setFirst({ ...first, [item.key]: ok })
      const rule = ruleOf(item.key)
      if (rule && item.old) recordRule(item.language, rule, ok)
    }
  }

  function next() {
    // Vuelve cuatro preguntas después, o al final si quedan menos.
    const later = wrong ? [...queue.slice(0, at + 5), item, ...queue.slice(at + 5)] : queue
    if (at + 1 >= later.length) writeStore(roundKey, round + 1)
    setRun({ round, queue: later, at: at + 1 })
    setAnswered(undefined)
  }

  function again() {
    setRun({ round: round + 1, queue: rounds[(round + 1) % rounds.length], at: 0 })
    setFirst({})
    setSolved([])
  }

  async function complete() {
    if (!finish) return
    setSaving(true)
    if (!done.includes(finish.id)) void enqueue({ type: 'study', kind: 'lesson' })
    markDone(finish.id, true)
    startRules(finish.language, finish.rules)
    writeStore(`lf-lesson-day-${finish.language}`, { day: localDay(), id: finish.id })
    const saved = enqueue({ type: 'words', language: finish.language, words: finish.words })
    // Sin cuenta no hay a dónde enviarlas todavía: se guardan al crearla.
    setAdded(finish.sample ? null : await saved)
    router.refresh()
    window.scrollTo(0, 0)
  }

  if (added !== undefined && finish) return <FinishScreen finish={finish} added={added} right={right} total={Object.keys(first).length} skipped={skipped} />

  if (!item)
    return (
      <div className="lf-panel text-center">
        <p className="text-3xl font-extrabold" style={{ color: 'var(--accent)' }}>{right} de {items.length}</p>
        <p className="text-base">a la primera</p>
        {finish && <p className="mx-auto mb-4 mt-3 max-w-[46ch] text-base" style={{ color: 'var(--muted)' }}>{passed ? 'Ya puedes cerrar la lección. Sus palabras y su gramática vuelven en tu repaso.' : `Para darla por aprendida hacen falta ${Math.ceil((items.length * PASS) / 100)}. Haz otra tanda: son preguntas distintas de lo mismo.`}</p>}
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          {finish ? passed && <button type="button" className="lf-btn" disabled={saving} onClick={complete}>{saving ? 'Guardando…' : 'Terminar la lección'}</button> : <Link href="/course" className="lf-btn">Volver al curso</Link>}
          <button type="button" className={finish && !passed ? 'lf-btn' : 'lf-btn lf-btn-soft'} onClick={again}>Otra tanda</button>
          {finish && !passed && <Link href={finish.sample ? '/' : '/today'} className="lf-btn lf-btn-soft">Seguir otro día</Link>}
        </div>
        {finish && !finish.sample && done.includes(finish.id) && <button type="button" className="mt-3 text-sm underline" onClick={() => markDone(finish.id, false)}>Desmarcar como terminada</button>}
      </div>
    )

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="lf-meter flex-1" role="progressbar" aria-label="Avance de la práctica" aria-valuenow={solved.length} aria-valuemin={0} aria-valuemax={items.length}><i style={{ width: `${(100 * solved.length) / items.length}%` }} /></div>
        <b className="text-sm">{solved.length}/{items.length}</b>
      </div>
      {(item.old || item.key in first) && answered === undefined && <p className="mb-1 text-sm font-bold" style={{ color: 'var(--accent)' }}>{item.key in first ? 'Otra vez, esta la fallaste' : 'De una lección anterior'}</p>}
      <h2 className="mb-4 text-xl font-extrabold">{item.question}</h2>
      <Ask key={`${round}-${at}`} item={item} onAnswer={answer} />
      <div aria-live="polite">
        {wrong && item.rule && (
          <div className="mt-4 rounded-2xl p-4" style={{ background: 'var(--accent-soft)' }}>
            <b className="block">{item.rule.title}</b>
            {item.rule.example && <p className="mt-1">{item.rule.example}</p>}
            {onRule && !item.old && ruleOf(item.key) && <button type="button" onClick={onRule} className="mt-1 text-sm font-bold underline" style={{ color: 'var(--accent)' }}>Ver la gramática</button>}
          </div>
        )}
        {wrong && <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>Te la volvemos a preguntar en un momento, y otro día en «Mis errores».</p>}
      </div>
      {answered !== undefined && <button type="button" autoFocus className="lf-btn mt-5 w-full" onClick={next}>Continuar</button>}
    </div>
  )
}

function FinishScreen({ finish, added, right, total, skipped }: { finish: Finish; added: number | null; right: number; total: number; skipped: { title: string; open: () => void }[] }) {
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
      {finish.can && (
        <div className="mt-6 rounded-[20px] border p-5 text-left" style={{ borderColor: 'var(--line)' }}>
          <h3 className="font-extrabold">Ahora puedes</h3>
          <ul className="mt-2 flex flex-col gap-2">{finish.can.map((c) => <li key={c} className="flex gap-3"><span aria-hidden="true" style={{ color: 'var(--accent)' }}>✓</span>{c}</li>)}</ul>
        </div>
      )}
      {skipped.length > 0 && (
        <div className="mt-4 rounded-[20px] p-5 text-left" style={{ background: 'var(--warn-soft)' }}>
          <h3 className="font-extrabold">Te faltó hacer</h3>
          <ul className="mt-1 flex flex-wrap gap-x-4">{skipped.map((s) => <li key={s.title}><button type="button" className="py-1 underline" onClick={s.open}>{s.title}</button></li>)}</ul>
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
