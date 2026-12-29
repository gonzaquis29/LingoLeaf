'use client'

import { useState, type ReactNode } from 'react'

// Varios ejercicios, uno por pantalla: se elige arriba o se pasa al siguiente.
export function OneByOne({ parts }: { parts: { title: string; body: ReactNode }[] }) {
  const [at, setAt] = useState(0)
  if (!parts.length) return null
  return (
    <div>
      {parts.length > 1 && (
        <div className="lf-scroll-x -mx-4 mb-5 flex gap-2 px-4 lg:mx-0 lg:px-0" role="group" aria-label="Ejercicios">
          {parts.map((p, n) => <button key={p.title} type="button" aria-pressed={n === at} onClick={() => setAt(n)} className="lf-chip lf-pick shrink-0">{p.title}</button>)}
        </div>
      )}
      {parts.map((p, n) => (
        <section key={p.title} hidden={n !== at}>
          <h2 className="mb-3 text-xl font-extrabold">{p.title}</h2>
          {p.body}
        </section>
      ))}
      {at + 1 < parts.length && <button type="button" className="mt-5 text-sm font-bold underline" style={{ color: 'var(--accent)' }} onClick={() => setAt(at + 1)}>Siguiente ejercicio: {parts[at + 1].title} →</button>}
    </div>
  )
}
