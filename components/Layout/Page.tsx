import type { ComponentProps, ReactNode } from 'react'
import Link from 'next/link'
import { Header } from '@/components/Layout/Header'

// Tres anchos en toda la app: tablero, lista y lectura.
const WIDTH = { wide: 'max-w-[1320px]', list: 'max-w-[960px]', read: 'max-w-[720px]' }

export interface Stat {
  text: string
  href?: string
}

// Marco común de las pantallas: navegación, vuelta atrás, título, cifras y contenido.
export function Page({ header, width = 'wide', title, subtitle, back, stats, action, children }: {
  header: ComponentProps<typeof Header>
  width?: keyof typeof WIDTH
  title?: string
  subtitle?: ReactNode
  back?: { href: string; label: string }
  stats?: Stat[]
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <>
      <Header {...header} />
      <main id="contenido" className={`mx-auto w-full flex-1 px-4 pb-24 pt-5 lg:px-8 lg:pt-7 ${WIDTH[width]}`}>
        {back && <Link href={back.href} className="mb-2 inline-block py-1 text-sm font-bold" style={{ color: 'var(--accent)' }}>← {back.label}</Link>}
        {title && (
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-2xl font-extrabold">{title}</h1>
              {subtitle && <p className="mt-1 max-w-[70ch] text-base" style={{ color: 'var(--muted)' }}>{subtitle}</p>}
              {stats && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {stats.map((s) => (
                    <li key={s.text}>{s.href ? <Link href={s.href} className="lf-chip lf-tap block">{s.text} →</Link> : <span className="lf-chip block">{s.text}</span>}</li>
                  ))}
                </ul>
              )}
            </div>
            {action}
          </div>
        )}
        {children}
      </main>
    </>
  )
}
