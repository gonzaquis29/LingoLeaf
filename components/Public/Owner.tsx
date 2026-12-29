import Link from 'next/link'
import { SITE, legalReady } from '@/lib/site'

// Datos de quien vende. Si faltan se dice, no se inventan.
export function Owner() {
  if (!legalReady()) return <p>Los datos del titular del servicio (nombre o razón social, RUC, domicilio y correo) se publicarán aquí antes de poner a la venta cualquier plan.</p>
  return <p>{SITE.owner}, con RUC {SITE.ruc} y domicilio en {SITE.address}. Correo: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
}
export const ContactLink = () => (SITE.email ? <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : <Link href="/contacto">la página de contacto</Link>)
