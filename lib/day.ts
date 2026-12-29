import 'server-only'
import { cookies } from 'next/headers'

// El «hoy» del usuario: su navegador deja la zona horaria en una cookie (components/CloudSync).
export const ZONE_COOKIE = 'lf-tz'
const FALLBACK = process.env.APP_TIMEZONE ?? 'America/Lima'

export async function userZone(): Promise<string> {
  const zone = decodeURIComponent((await cookies()).get(ZONE_COOKIE)?.value ?? '')
  try {
    if (zone) new Intl.DateTimeFormat('en-CA', { timeZone: zone })
    return zone || FALLBACK
  } catch {
    return FALLBACK
  }
}

export { dayIn, startOfDay, shiftDay, currentStreak } from '@/lib/streak'
