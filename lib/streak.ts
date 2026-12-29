// Fechas «AAAA-MM-DD» en una zona horaria. Sin dependencias: se prueba en tests/logica.test.mjs.
export const dayIn = (zone: string, date = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date)

export const shiftDay = (day: string, by: number) => new Date(Date.parse(`${day}T00:00:00Z`) + by * 86400000).toISOString().slice(0, 10)

// Instante (ISO) en que empieza el día en esa zona, también con horario de verano.
export function startOfDay(zone: string, day: string): string {
  const guess = Date.parse(`${day}T00:00:00Z`)
  const offsetAt = (instant: number) => {
    const p = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
        .formatToParts(new Date(instant))
        .map((x) => [x.type, Number(x.value)])
    )
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - instant
  }
  const first = guess - offsetAt(guess)
  return new Date(guess - offsetAt(first)).toISOString()
}

// Si pasó un día entero sin actividad, la racha que se muestra es 0.
export function currentStreak(profile: { streak_days: number | null; last_active_date?: string | null }, today: string) {
  const last = profile.last_active_date
  return last && last >= shiftDay(today, -1) ? (profile.streak_days ?? 0) : 0
}
