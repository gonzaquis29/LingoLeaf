'use client'

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto flex max-w-[420px] flex-1 flex-col items-center justify-center px-6 text-center">
      <p className="text-5xl" aria-hidden="true">🍂</p>
      <h1 className="font-jakarta mt-3 text-xl font-extrabold">Algo salió mal</h1>
      <p className="mt-1 text-sm">No se pudo cargar esta pantalla.</p>
      <button type="button" className="lf-btn mt-5" onClick={reset}>Intentar otra vez</button>
    </main>
  )
}
