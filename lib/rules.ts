import { shiftDay } from '@/lib/streak'

// La gramática también se repasa: cada punto de una lección terminada vuelve con otra pregunta, cada vez más tarde.
export interface Rule {
  /** Cuántas veces seguidas salió bien. */
  n: number
  /** Día en que toca, AAAA-MM-DD. */
  due: string
  at: number
}
export type Rules = Record<string, Rule>

const LADDER = [1, 3, 7, 16, 35, 90]
export const rulesKey = (language: string) => `lf-rules-${language}`

export function nextRule(old: Rule | undefined, right: boolean, today: string, at = Date.now()): Rule {
  const n = right ? (old?.n ?? 0) + 1 : 0
  return { n, due: shiftDay(today, LADDER[Math.min(n, LADDER.length - 1)]), at }
}
// Las que tocan hoy, primero las más atrasadas.
export const dueRules = (rules: Rules, today: string) => Object.keys(rules).filter((k) => rules[k].due <= today).sort((a, b) => rules[a].due.localeCompare(rules[b].due))
