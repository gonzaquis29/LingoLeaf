export const NEW_CARDS_PER_DAY = 20
export const DAILY_GOAL = 30
// Lo que suma cada actividad a la meta del día. Es la única lista: la usan las pantallas y las ayudas.
export const POINTS = { review: 1, lesson: 10, exam: 15, reading: 10, game: 5, practice: 5 } as const

// Deja pasar todos los repasos y solo las tarjetas nuevas que caben en el cupo del día.
export function limitNewCards<T extends { repetitions: number; last_reviewed_at?: string | null }>(cards: T[], startedToday: number): T[] {
  let room = Math.max(0, NEW_CARDS_PER_DAY - startedToday)
  return cards.filter((card) => card.repetitions > 0 || card.last_reviewed_at || room-- > 0)
}
