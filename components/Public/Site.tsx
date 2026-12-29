import type { ReactNode } from 'react'
import Link from 'next/link'
import { Logo } from '@/components/Layout/Logo'

const LINKS = [['/terminos', 'Términos'], ['/privacidad', 'Privacidad'], ['/reembolsos', 'Reembolsos'], ['/contacto', 'Contacto'], ['/creditos', 'Créditos y licencias'], ['/reclamaciones', 'Libro de Reclamaciones']]

export function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b bg-white" style={{ borderColor: 'var(--line)' }}>
      <div className="mx-auto flex h-[66px] max-w-[1200px] items-center justify-between gap-3 px-4 lg:px-8">
        <Link href="/" aria-label="LingoLeaf, inicio"><Logo /></Link>
        <nav className="flex items-center gap-2 text-sm font-bold sm:gap-4">
          {children}
          <Link href="/login" className="px-2 py-2">Entrar</Link>
          <Link href="/register" className="lf-btn !px-4 !py-2">Crear cuenta</Link>
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-auto text-white" style={{ background: 'var(--accent-strong)' }}>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Logo light />
        <nav aria-label="Información" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {LINKS.map(([href, name]) => <Link key={href} href={href} className="underline underline-offset-4">{name}</Link>)}
        </nav>
      </div>
    </footer>
  )
}

// Página de texto: título, fecha y secciones.
export function Article({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <article className="lf-article mx-auto w-full max-w-[720px] px-4 py-10 lg:py-14">
      <h1 className="text-2xl font-extrabold">{title}</h1>
      {updated && <p className="!mt-1 text-sm" style={{ color: 'var(--muted)' }}>Actualizado el {updated}</p>}
      {children}
    </article>
  )
}
