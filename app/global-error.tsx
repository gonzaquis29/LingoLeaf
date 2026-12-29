'use client'

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 480, margin: '20vh auto', padding: 20 }}>
        <h1>LingoLeaf no cargó</h1>
        <p>Lo que ya hiciste sigue guardado. Inténtalo otra vez.</p>
        <button type="button" onClick={reset}>Intentar otra vez</button>
      </body>
    </html>
  )
}
