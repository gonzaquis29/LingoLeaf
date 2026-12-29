import type { Metadata } from 'next'
import Link from 'next/link'
import { Article } from '@/components/Public/Site'
import { SITE } from '@/lib/site'

export const metadata: Metadata = { title: 'Reembolsos' }

export default function RefundsPage() {
  return (
    <Article title="Reembolsos y cancelación" updated={SITE.updated}>
      <p>Hoy LingoLeaf no cobra, así que no hay pagos que devolver.</p>
      <p>Antes de abrir la venta de cualquier plan, esta página dirá en cuántos días puedes pedir la devolución, cómo hacerlo y cuándo te llega el dinero. Verás esas condiciones junto al precio, antes de pagar.</p>
      <p>Si algo del servicio no te satisface, puedes escribirnos desde <Link href="/contacto">Contacto</Link> o usar el <Link href="/reclamaciones">Libro de Reclamaciones</Link>.</p>
    </Article>
  )
}
