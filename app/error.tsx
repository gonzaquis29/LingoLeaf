'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

// Avisa del fallo (tabla app_errors) y ofrece seguir. Tu avance ya está guardado en el dispositivo.
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    void createClient()
      .rpc('report_error', { p_page: location.pathname, p_message: error.message, p_digest: error.digest ?? '', p_agent: navigator.userAgent })
      .then(() => {}, () => {})
  }, [error])
  return (
    <main id="contenido" className="mx-auto flex w-full max-w-[480px] flex-1 flex-col items-start justify-center px-5 py-16">
      <h1 className="text-2xl font-extrabold">Esta pantalla no cargó</h1>
      <p className="mt-2 text-lg" style={{ color: 'var(--muted)' }}>Lo que ya hiciste sigue guardado. Suele arreglarse al intentarlo otra vez.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="lf-btn" onClick={reset}>Intentar otra vez</button>
        {/* Recarga completa a propósito: limpia lo que haya quedado a medias. */}
        <a href="/today" className="lf-btn lf-btn-soft">Ir a Hoy</a>
      </div>
    </main>
  )
}
