export const DAILY_GOAL = 30
// Según el ritmo elegido: cuántas palabras nuevas entran al día y cuántas tarjetas tiene una sesión.
export const newPerDay = (goal: number) => (goal <= 15 ? 8 : goal <= 30 ? 14 : 22)
export const sessionSize = (goal: number) => (goal <= 15 ? 20 : goal <= 30 ? 40 : 70)
// Lo que suma cada actividad a la meta del día. Es la única lista: la usan las pantallas y las ayudas.
export const POINTS = { review: 1, lesson: 10, exam: 15, reading: 10, game: 5, practice: 5 } as const

// Deja pasar todos los repasos y solo las tarjetas nuevas que caben en el cupo del día.
export function limitNewCards<T extends { repetitions: number; last_reviewed_at?: string | null }>(cards: T[], startedToday: number, perDay = newPerDay(DAILY_GOAL)): T[] {
  let room = Math.max(0, perDay - startedToday)
  return cards.filter((card) => card.repetitions > 0 || card.last_reviewed_at || room-- > 0)
}

// Cuántas palabras nuevas se empezaron hoy («2026-12-30:6»). Lo escribe solo el servidor.
export const startedKey = (language: string) => `lf-srv-new-${language}`
export const startedOn = (value: string | undefined, day: string) => (value?.startsWith(`${day}:`) ? Number(value.slice(11)) || 0 : 0)
