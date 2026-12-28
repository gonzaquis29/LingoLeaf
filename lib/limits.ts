export const NEW_CARDS_PER_DAY = 20
// Un repaso suma 1 punto; una lección, 10; un simulacro, 15.
export const DAILY_GOAL = 30

// Deja pasar todos los repasos y solo las tarjetas nuevas que caben en el cupo del día.
export function limitNewCards<T extends { repetitions: number; last_reviewed_at?: string | null }>(cards: T[], startedToday: number): T[] {
  let room = Math.max(0, NEW_CARDS_PER_DAY - startedToday)
  return cards.filter((card) => card.repetitions > 0 || card.last_reviewed_at || room-- > 0)
}
