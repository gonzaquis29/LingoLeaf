import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter, SiteHeader } from '@/components/Public/Site'

export const metadata: Metadata = { title: 'No encontramos esa página' }

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" className="mx-auto flex w-full max-w-[560px] flex-1 flex-col items-start justify-center px-4 py-20">
        <h1 className="text-2xl font-extrabold">No encontramos esa página</h1>
        <p className="mt-3 text-lg" style={{ color: 'var(--muted)' }}>El enlace puede estar mal escrito, o lo que buscas ya no existe.</p>
        <Link href="/" className="lf-btn mt-6">Ir al inicio</Link>
      </main>
      <SiteFooter />
    </>
  )
}
