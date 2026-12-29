'use server'

import { createClient } from '@/lib/supabase/server'

export type ComplaintState = { error: string } | { code: string; date: string; copy: [string, string][] } | undefined

const LABELS: Record<string, string> = {
  kind: 'Tipo', name: 'Nombre', document: 'Documento', address: 'Domicilio', email: 'Correo', phone: 'Teléfono', minor_guardian: 'Madre, padre o tutor', item: 'Producto o servicio', amount: 'Monto', detail: 'Detalle', request: 'Pedido',
}

export async function fileComplaint(_prev: ComplaintState, form: FormData): Promise<ComplaintState> {
  // Campo invisible: solo lo llenan los programas que envían basura.
  if (form.get('website')) return { error: 'No se pudo enviar.' }
  const data = Object.fromEntries(Object.keys(LABELS).map((k) => [k, String(form.get(k) ?? '').trim()]))
  if (data.detail.length < 10) return { error: 'Cuenta el detalle con al menos 10 caracteres.' }
  const supabase = await createClient()
  const { data: code, error } = await supabase.rpc('file_complaint', { p: data })
  if (error) return { error: 'No se pudo registrar en este momento. Tus datos siguen en el formulario: inténtalo otra vez en unos minutos o escríbenos desde Contacto.' }
  return {
    code,
    date: new Date().toLocaleString('es-PE', { timeZone: 'America/Lima', dateStyle: 'long', timeStyle: 'short' }),
    copy: Object.entries(LABELS).filter(([k]) => data[k]).map(([k, name]) => [name, data[k]]),
  }
}
