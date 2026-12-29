import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          response = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Refresca la sesión si el token expiró — necesario para que los Server Components vean al usuario logueado.
  // getClaims() renueva la sesión si expiró y la valida localmente, sin un viaje a Supabase por petición.
  await supabase.auth.getClaims()

  return response
}

export const config = {
  // Los archivos y las páginas de texto no usan la sesión.
  matcher: ['/((?!_next/static|_next/image|dict/|photos/|audio/|terminos|privacidad|reembolsos|contacto|creditos|muestra|adios|.*\\.(?:ico|svg|png|jpg|jpeg|gif|webp|mp3|json|js|txt|xml|html)$).*)'],
}
