'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PlayButton, Credit } from '@/components/Course/Items'

const OPTIONS = ['¿Cómo te va?', '¿Cómo te llamas?', '¿Adónde vas?']

// Una pregunta de verdad en la portada: se aprende algo antes de leer nada sobre la app.
export function TryIt() {
  const [chosen, setChosen] = useState<number>()
  return (
    <div className="lf-panel lg:!p-7">
      <h2 className="text-xl font-extrabold">Prueba ahora: ¿qué te preguntan?</h2>
      <p className="mt-3"><PlayButton src="/audio/4189529.mp3" /> <Credit>Voz: vlecomte (CC BY-SA 4.0). Texto: Tatoeba (CC BY 2.0 FR).</Credit></p>
      <div className="mt-3 flex flex-col gap-2">
        {OPTIONS.map((o, i) => (
          <button key={o} type="button" disabled={chosen !== undefined} data-state={chosen === undefined ? undefined : i === 0 ? 'right' : chosen === i ? 'wrong' : undefined} onClick={() => setChosen(i)} className="lf-option lf-answer px-4 py-3 text-left font-semibold">{o}</button>
        ))}
      </div>
      {chosen !== undefined && (
        <div role="status" className="mt-4 rounded-2xl p-4" style={{ background: 'var(--accent-soft)' }}>
          <p><b>{chosen === 0 ? 'Sí.' : 'Era «¿cómo te va?».'}</b> «Comment ça va ?» Se contesta «Ça va bien, merci».</p>
          <Link href="/muestra" className="mt-1 inline-block font-bold underline" style={{ color: 'var(--accent)' }}>Seguir con la primera lección →</Link>
        </div>
      )}
    </div>
  )
}
