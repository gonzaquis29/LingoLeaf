'use client'

import { useEffect, useRef, useState, useTransition, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { signOut } from '@/app/actions/auth'
import { setActiveLang } from '@/app/actions/profile'
import { languageInfo, languageName } from '@/lib/languages'
import { useUserInitial } from '@/components/UserProvider'
import { Icon } from '@/components/Shared/Icon'
import { Logo } from '@/components/Layout/Logo'
import type { Language } from '@/types'

interface HeaderProps {
  /** Pantallas de concentración (lección, lectura, repaso): en el celular no hay cabecera ni barra inferior. */
  focus?: boolean
  activeLang?: Language
  learningLanguages?: Language[]
  streakDays?: number
  dueCount?: number
}

// Las cinco secciones: las mismas en celular y en PC.
const SECTIONS = [
  { href: '/today', label: 'Hoy', under: ['/today'], icon: <path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9Z" /> },
  { href: '/course', label: 'Curso', under: ['/course', '/level'], icon: <path d="M12 4 2 9l10 5 10-5-10-5ZM6 11.5V17c3 2.5 9 2.5 12 0v-5.5" /> },
  { href: '/library', label: 'Leer', under: ['/library', '/reader', '/add', '/videos'], icon: <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 23H20" /> },
  { href: '/practice', label: 'Practicar', under: ['/practice', '/review', '/game', '/mistakes'], icon: <path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 3v5h5M4 13a8 8 0 0 0 14.5 4.5L20 16m0 5v-5h-5" /> },
  { href: '/vocabulary', label: 'Palabras', under: ['/vocabulary'], icon: <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" /> },
]
const isOn = (pathname: string, roots: string[]) => roots.some((r) => pathname === r || pathname.startsWith(`${r}/`))
const Glyph = ({ children, size }: { children: ReactNode; size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)

export function Header({ focus, activeLang, learningLanguages = [], streakDays, dueCount = 0 }: HeaderProps) {
  const initial = useUserInitial()
  const router = useRouter()
  const pathname = usePathname()
  const [switching, startSwitch] = useTransition()

  // Cambiar de idioma no te saca de la pantalla, salvo donde lo abierto es del idioma anterior.
  const change = (code: Language) =>
    startSwitch(async () => {
      await setActiveLang(code)
      if (pathname.startsWith('/reader')) router.push('/library')
      else if (pathname.startsWith('/course/')) router.push('/course')
      else router.refresh()
    })

  const active = activeLang && languageInfo(activeLang)
  const langItems = (
    <>
      {learningLanguages.filter((code) => code !== activeLang).map((code) => (
        <button key={code} type="button" onClick={() => change(code)} className="lf-item"><span aria-hidden="true">{languageInfo(code)?.flag}</span>{languageName(code, 'es')}</button>
      ))}
      <Link href="/profile#idiomas" className="lf-item">Agregar un idioma</Link>
    </>
  )
  const userItems = (
    <>
      <Link href="/stats" className="lf-item">Progreso</Link>
      <Link href="/profile" className="lf-item">Perfil y ajustes</Link>
      <form action={signOut}><button type="submit" className="lf-item" style={{ color: 'var(--danger)' }}>Cerrar sesión</button></form>
    </>
  )
  const avatar = <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold text-white" style={{ background: 'var(--accent)' }}>{initial || <Icon name="user" size={16} />}</span>
  const streakText = streakDays === 1 ? '1 día seguido' : `${streakDays} días seguidos`

  return (
    <>
      <aside className="lf-side fixed inset-y-0 left-0 z-30 hidden w-[232px] flex-col overflow-y-auto border-r bg-white px-4 py-5 lg:flex" style={{ borderColor: 'var(--line)' }}>
        <Link href="/today" className="mb-6 px-2" aria-label="LingoLeaf, ir a Hoy"><Logo /></Link>
        <nav aria-label="Secciones" className="flex flex-col gap-1">
          {SECTIONS.map(({ href, label, under, icon }) => {
            const on = isOn(pathname, under)
            return (
              <Link key={href} href={href} aria-current={on ? 'page' : undefined} className="flex items-center gap-3 rounded-xl px-3 py-2.5 font-bold" style={on ? { background: 'var(--accent)', color: '#fff' } : undefined}>
                <Glyph size={20}>{icon}</Glyph>
                <span className="flex-1">{label}</span>
                {href === '/practice' && dueCount > 0 && <DueBadge n={dueCount} />}
              </Link>
            )
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-2 pt-5">
          {streakDays !== undefined && <Link href="/stats" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold" style={{ background: 'var(--warn-soft)', color: 'var(--warn)' }}><Icon name="flame" size={16} strokeWidth={2.2} /> {streakText}</Link>}
          {active && <Menu up label={<><span aria-hidden="true">{active.flag}</span> <span className="flex-1">{switching ? 'Cambiando…' : languageName(activeLang, 'es')}</span></>} name="Cambiar de idioma" className="w-full rounded-xl border px-3 py-2.5 text-sm font-bold">{langItems}</Menu>}
          <Menu up label={<>{avatar}<span className="flex-1">Perfil</span></>} name="Perfil" className="w-full rounded-xl border px-2 py-1.5 text-sm font-bold">{userItems}</Menu>
        </div>
      </aside>

      {!focus && (
        <>
          <header className="sticky top-0 z-30 flex h-[62px] w-full items-center justify-between gap-3 border-b bg-white px-4 sm:px-8 lg:hidden" style={{ borderColor: 'var(--line)' }}>
            <Link href="/today" aria-label="LingoLeaf, ir a Hoy"><Logo size={26} /></Link>
            <div className="flex shrink-0 items-center gap-2">
              {streakDays !== undefined && <Link href="/stats" aria-label={`${streakText}, ver progreso`} className="flex h-11 items-center gap-1 rounded-full px-3 text-sm font-bold" style={{ background: 'var(--warn-soft)', color: 'var(--warn)' }}><Icon name="flame" size={16} strokeWidth={2.2} />{streakDays}</Link>}
              {active && <Menu label={<span aria-hidden="true" className={switching ? 'opacity-50' : ''}>{active.flag}</span>} name={`Idioma: ${languageName(activeLang, 'es')}. Cambiar`} className="h-11 rounded-full border px-3">{langItems}</Menu>}
              <Menu label={avatar} name="Perfil" className="h-11 rounded-full" plain>{userItems}</Menu>
            </div>
          </header>
          <nav aria-label="Secciones" className="lf-bottom-nav fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t bg-white lg:hidden" style={{ borderColor: 'var(--line)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
            {SECTIONS.map(({ href, label, under, icon }) => {
              const on = isOn(pathname, under)
              return (
                <Link key={href} href={href} aria-current={on ? 'page' : undefined} className="relative flex h-[62px] flex-col items-center justify-center gap-1 text-xs font-bold" style={{ color: on ? 'var(--accent)' : 'var(--muted)' }}>
                  {on && <span className="absolute left-1/2 top-0 h-[3px] w-8 -translate-x-1/2 rounded-b-full" style={{ background: 'var(--accent)' }} />}
                  <span className="relative"><Glyph size={22}>{icon}</Glyph>{href === '/practice' && dueCount > 0 && <span className="absolute -right-4 -top-2"><DueBadge n={dueCount} /></span>}</span>
                  {label}
                </Link>
              )
            })}
          </nav>
        </>
      )}
    </>
  )
}

const DueBadge = ({ n }: { n: number }) => (
  <span className="rounded-full px-1.5 text-xs font-extrabold" style={{ background: 'var(--lime)', color: 'var(--accent-strong)' }}>{n > 99 ? '99+' : n}<span className="sr-only"> palabras por repasar</span></span>
)

// Menú desplegable: se cierra al elegir, con Escape o tocando fuera.
function Menu({ label, name, className, up, plain, children }: { label: ReactNode; name: string; className: string; up?: boolean; plain?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const outside = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      box.current?.querySelector('button')?.focus()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  return (
    <div ref={box} className="relative">
      <button type="button" aria-expanded={open} aria-label={name} onClick={() => setOpen(!open)} className={`flex items-center gap-2 text-left ${className}`} style={{ borderColor: 'var(--line)' }}>
        {label}
        {!plain && <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>}
      </button>
      {open && (
        <div
          className={`absolute z-40 min-w-[200px] rounded-2xl border bg-white p-2 shadow-xl ${up ? 'bottom-[calc(100%+6px)] left-0 w-full' : 'right-0 top-[calc(100%+6px)]'}`}
          style={{ borderColor: 'var(--line)' }}
          // «Cerrar sesión» no cierra el menú: quitaría el formulario antes de enviarlo.
          onClick={(e) => !(e.target as HTMLElement).closest('form') && (e.target as HTMLElement).closest('a,button') && setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  )
}
