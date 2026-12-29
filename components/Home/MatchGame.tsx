'use client'

import { useEffect, useState } from 'react'
import { shuffledOrder } from '@/lib/shuffle'
import { useStore, writeStore } from '@/lib/localStore'
import { enqueue } from '@/lib/outbox'
import { speak } from '@/lib/voice'
import { COLORS } from '@/lib/theme'

export type Pair = [word: string, meaning: string]
interface Card {
  id: string
  pair: number
  text: string
  isWord: boolean
}

const SIZE = 6
const elapsed = (since: number) => Math.round((Date.now() - since) / 100) / 10

export function MatchGame({ language, pairs }: { language: string; pairs: Pair[] }) {
  const [round, setRound] = useState('')
  const [picked, setPicked] = useState<Card | null>(null)
  const [wrong, setWrong] = useState<string[]>([])
  const [found, setFound] = useState<number[]>([])
  const [start, setStart] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const best = useStore<number>(`lf-best-${language}`, 0)
  const chosen = round ? shuffledOrder(round, pairs.length).slice(0, SIZE) : []
  const cards: Card[] = chosen.flatMap((pair) => [
    { id: `w${pair}`, pair, text: pairs[pair][0], isWord: true },
    { id: `m${pair}`, pair, text: pairs[pair][1], isWord: false },
  ])
  const board = shuffledOrder(`${round}-b`, cards.length).map((i) => cards[i])
  const won = !!round && found.length === SIZE

  useEffect(() => {
    if (!round || won) return
    const timer = setInterval(() => setSeconds((Date.now() - start) / 1000), 100)
    return () => clearInterval(timer)
  }, [round, won, start])

  function play() {
    setRound(String(Date.now()))
    setStart(Date.now())
    setSeconds(0)
    setFound([])
    setPicked(null)
  }

  function tap(card: Card) {
    if (card.isWord) speak(card.text, language)
    if (!picked || picked.id === card.id) return setPicked(picked ? null : card)
    if (picked.pair === card.pair && picked.isWord !== card.isWord) {
      const next = [...found, card.pair]
      setFound(next)
      setPicked(null)
      if (next.length === SIZE) {
        const time = elapsed(start)
        setSeconds(time)
        if (!best || time < best) writeStore(`lf-best-${language}`, time)
        void enqueue({ type: 'study', kind: 'game' })
      }
      return
    }
    setWrong([picked.id, card.id])
    setPicked(null)
    setTimeout(() => setWrong([]), 500)
  }

  if (!round)
    return (
      <div className="lf-panel text-center">
        <p className="text-5xl" aria-hidden="true">🧩</p>
        {best > 0 && <p className="mt-2 font-bold">Tu mejor tiempo: {best.toFixed(1)} s</p>}
        <button type="button" className="lf-btn mt-4" onClick={play}>Jugar</button>
      </div>
    )

  return (
    <div>
      <p role="timer" className="mb-3 text-lg font-extrabold">⏱ {seconds.toFixed(1)} s {best > 0 && <span className="text-sm font-semibold " style={{ color: 'var(--muted)' }}>· mejor {best.toFixed(1)} s</span>}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {board.map((card) => {
          const done = found.includes(card.pair)
          return (
            <button
              key={card.id}
              type="button"
              disabled={done}
              aria-pressed={picked?.id === card.id}
              onClick={() => tap(card)}
              className={`lf-option min-h-[76px] px-3 py-3 ${card.isWord ? 'text-lg font-extrabold' : 'text-sm font-semibold'}`}
              style={{
                opacity: done ? 0.25 : 1,
                background: wrong.includes(card.id) ? COLORS.stateNewSoft : picked?.id === card.id ? 'var(--accent-soft)' : done ? COLORS.stateKnownSoft : '#fff',
                borderColor: picked?.id === card.id ? 'var(--accent)' : undefined,
              }}
            >
              {card.text}
            </button>
          )
        })}
      </div>
      {won && (
        <div className="lf-panel mt-5 text-center">
          <p className="lf-completion-icon text-4xl" aria-hidden="true">🏁</p>
          <p className="font-bold">Listo en {seconds.toFixed(1)} segundos</p>
          <button type="button" className="lf-btn mt-3" onClick={play}>Otra ronda</button>
        </div>
      )}
    </div>
  )
}
