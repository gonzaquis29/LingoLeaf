import { createClient } from '@/lib/supabase/server'
import { getUserIdentity } from '@/lib/supabase/auth'

// Todo lo que la app guarda de quien lo pide, en un archivo que puede leer cualquier programa.
export async function GET() {
  const supabase = await createClient()
  const user = await getUserIdentity(supabase)
  if (!user) return new Response('Inicia sesión para descargar tus datos.', { status: 401 })
  const all = async (table: string, column: string, order: string) => {
    const out: unknown[] = []
    for (let from = 0; ; from += 1000) {
      const { data, error } = await supabase.from(table).select('*').eq(column, user.id).order(order).range(from, from + 999)
      if (error) return out
      out.push(...data)
      if (data.length < 1000) return out
    }
  }
  const [perfil, palabras, textos, lecturas, dias, actividad, progreso] = await Promise.all([
    all('profiles', 'id', 'id'), all('vocabulary', 'user_id', 'id'), all('texts', 'owner_id', 'id'), all('reading_progress', 'user_id', 'text_id'),
    all('daily_stats', 'user_id', 'date'), all('study_events', 'user_id', 'id'), all('course_progress', 'user_id', 'key'),
  ])
  const body = JSON.stringify({ generado: new Date().toISOString(), correo: user.email, perfil, palabras, textos, lecturas, dias, actividad, progreso }, null, 2)
  return new Response(body, { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Disposition': 'attachment; filename="mis-datos-lingoleaf.json"', 'Cache-Control': 'no-store' } })
}
