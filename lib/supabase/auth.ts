import type { SupabaseClient } from '@supabase/supabase-js'

// Id del usuario autenticado para renderizar páginas. getClaims() valida el JWT localmente
// (claves públicas cacheadas) en vez de un viaje a Supabase como getUser(). El proxy ya refresca la
// sesión; las Server Actions de escritura siguen usando getUser() como validación explícita.
export async function getUserId(supabase: SupabaseClient): Promise<string | null> {
  const { data } = await supabase.auth.getClaims()
  return data?.claims?.sub ?? null
}

// Igual que getUserId, más el email (también viene en el JWT, sin viaje extra) — para el avatar.
export async function getUserIdentity(supabase: SupabaseClient): Promise<{ id: string; email: string | null } | null> {
  const { data } = await supabase.auth.getClaims()
  const claims = data?.claims
  if (!claims?.sub) return null
  return { id: claims.sub, email: typeof claims.email === 'string' ? claims.email : null }
}
