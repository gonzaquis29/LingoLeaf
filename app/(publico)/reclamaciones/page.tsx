import type { Metadata } from 'next'
import { Article } from '@/components/Public/Site'
import { Owner } from '@/components/Public/Owner'
import { ComplaintForm } from '@/components/Public/ComplaintForm'

export const metadata: Metadata = { title: 'Libro de Reclamaciones' }
export const dynamic = 'force-dynamic'

export default function ComplaintsPage() {
  return (
    <Article title="Libro de Reclamaciones">
      <p>Conforme a lo establecido en el Código de Protección y Defensa del Consumidor, este servicio cuenta con un Libro de Reclamaciones virtual a tu disposición.</p>
      <Owner />
      <ComplaintForm today={new Date().toLocaleDateString('es-PE', { timeZone: 'America/Lima', dateStyle: 'long' })} />
      <p className="text-sm">Respondemos en un plazo no mayor de quince días hábiles. Presentar un reclamo aquí no impide acudir a otras vías de solución de controversias ni es requisito previo para denunciar ante el Indecopi.</p>
    </Article>
  )
}
