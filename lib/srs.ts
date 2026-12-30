import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card } from 'ts-fsrs'
import { Grade, WordStatus } from '@/types'

// Repaso espaciado FSRS. No hace falta cambiar la base: la estabilidad se guarda en interval_days
// (con 90 % de retención coinciden) y la dificultad (1-10) en ease_factor (1.3-3.3).
export interface SrsState {
  ease_factor: number
  interval_days: number
  repetitions: number
  last_reviewed_at?: string | null
}

const scheduler = fsrs(generatorParameters({ request_retention: 0.9, enable_fuzz: false, enable_short_term: false }))

const RATING = { again: Rating.Again, hard: Rating.Hard, good: Rating.Good, easy: Rating.Easy } as const

const toDifficulty = (ease: number) => Math.min(10, Math.max(1, 1 + (3.3 - ease) * 4.5))
const toEase = (difficulty: number) => 3.3 - (difficulty - 1) / 4.5

function toCard(state: SrsState, now: Date): Card {
  if (!state.last_reviewed_at && state.repetitions === 0) return createEmptyCard(now)
  const stability = Math.max(state.interval_days, 0.5)
  const last = state.last_reviewed_at ? new Date(state.last_reviewed_at) : new Date(now.getTime() - stability * 86400000)
  return {
    ...createEmptyCard(now),
    stability,
    difficulty: toDifficulty(state.ease_factor),
    reps: state.repetitions,
    state: State.Review,
    scheduled_days: state.interval_days,
    last_review: last,
  }
}

export function schedule(state: SrsState, grade: Grade, now = new Date()) {
  const { card } = scheduler.next(toCard(state, now), now, RATING[grade])
  const failed = grade === 'again'
  const interval = Math.max(1, Math.round(failed ? card.stability : card.scheduled_days))
  const repetitions = failed ? 0 : state.repetitions + 1
  const status: WordStatus = failed ? 'new' : interval >= 21 ? 'known' : 'learning'
  // "Otra vez" vence ya, para volver a verla en la misma sesión.
  const due = failed ? now : new Date(now.getTime() + interval * 86400000)

  return {
    ease_factor: toEase(card.difficulty),
    interval_days: interval,
    repetitions,
    due_date: due.toISOString(),
    status,
  }
}

export function newCardState() {
  return { ease_factor: 2.5, interval_days: 0, repetitions: 0, due_date: new Date().toISOString(), status: 'new' as WordStatus }
}

// «Ya la sé»: entra directo como conocida, con el primer repaso a las tres semanas.
export function knownCardState() {
  return { ease_factor: 2.5, interval_days: 21, repetitions: 4, due_date: new Date(Date.now() + 21 * 86400000).toISOString(), status: 'known' as WordStatus }
}

// Palabras que la prueba de nivel da por sabidas: su primera comprobación se reparte, unas doce por día desde la próxima semana.
export function placedCardState(n: number) {
  const days = 7 + Math.floor(n / 12)
  return { ...knownCardState(), interval_days: Math.max(21, days), due_date: new Date(Date.now() + days * 86400000).toISOString() }
}

// Nivel de familiaridad 1-4 dentro de 'learning' (estilo LingQ), derivado de repetitions.
export function wordLevel(repetitions: number): 1 | 2 | 3 | 4 {
  return Math.min(Math.max(repetitions, 1), 4) as 1 | 2 | 3 | 4
}
