import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// Destino de los enlaces que Supabase envía por correo (confirmar cuenta, cambiar contraseña).
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code')
  const next = req.nextUrl.searchParams.get('next')
  const target = next === '/reset' ? '/reset' : '/onboarding'
  if (code) {
    const { error } = await (await createClient()).auth.exchangeCodeForSession(code)
    if (!error) return NextResponse.redirect(new URL(target, req.url))
  }
  return NextResponse.redirect(new URL('/login', req.url))
}
