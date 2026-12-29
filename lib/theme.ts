export const COLORS = {
  ink: '#14213a',
  mossMid: '#0e5a45',
  mossSoft: '#f2f5f3',
  muted: '#5a6478',
  stateNew: 'oklch(52% 0.18 25)',
  stateLearning: 'oklch(52% 0.12 60)',
  stateKnown: 'oklch(48% 0.12 145)',
  stateNewSoft: 'oklch(94% 0.05 25)',
  stateLearningSoft: 'oklch(94% 0.05 70)',
  stateKnownSoft: 'oklch(93% 0.045 145)',
} as const

// Fondo de una palabra que estás aprendiendo: se aclara con cada nivel (1 a 4) hasta quedar sin marca.
export function learningHighlight(level: number): string {
  const lvl = Math.min(Math.max(level || 1, 1), 4)
  return `oklch(${82 + lvl * 4}% ${0.09 - lvl * 0.015} 70)`
}

// Qué tan difícil será un texto según el porcentaje de palabras que ya conoces.
export function pctInfo(pct: number): { labelKey: 'pct_very_hard' | 'pct_challenging' | 'pct_ideal' | 'pct_mastered'; color: string } {
  if (pct < 70) return { labelKey: 'pct_very_hard', color: COLORS.stateNew }
  if (pct < 90) return { labelKey: 'pct_challenging', color: COLORS.stateLearning }
  if (pct < 98) return { labelKey: 'pct_ideal', color: COLORS.mossMid }
  return { labelKey: 'pct_mastered', color: COLORS.ink }
}
