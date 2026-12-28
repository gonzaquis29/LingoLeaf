'use client'

import { useState, useTransition } from 'react'
import { deleteText } from '@/app/actions/texts'

// Dos toques para borrar: el primero pide confirmación.
export function DeleteText({ id, title }: { id: string; title: string }) {
  const [asking, setAsking] = useState(false)
  const [failed, setFailed] = useState(false)
  const [pending, start] = useTransition()
  return (
    <div className="relative z-10 text-center text-xs">
      <button
        type="button"
        className="underline opacity-70"
        disabled={pending}
        aria-label={`Borrar ${title}`}
        onClick={() => (asking ? start(async () => setFailed(!(await deleteText(id)).ok)) : setAsking(true))}
      >
        {asking ? 'Toca otra vez para borrarlo' : 'Borrar'}
      </button>
      {failed && <p>No se pudo borrar (falta ejecutar migration_v8).</p>}
    </div>
  )
}
