import { Header } from '@/components/Layout/Header'

// La navegación queda en su sitio y solo el contenido muestra que está cargando.
export default function Loading() {
  return (
    <>
      <Header />
      <main aria-busy="true" className="mx-auto w-full max-w-[1320px] flex-1 px-4 pb-24 pt-5 lg:px-8 lg:pt-7">
        <p className="sr-only" role="status">Cargando</p>
        <div className="lf-skeleton mb-6 h-9 w-48 rounded-xl" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => <div key={i} className="lf-skeleton h-44 rounded-[22px]" />)}
        </div>
      </main>
    </>
  )
}
