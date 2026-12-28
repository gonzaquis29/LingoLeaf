'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { signOut } from '@/app/actions/auth'
import { setActiveLang } from '@/app/actions/profile'
import { languageInfo, languageName } from '@/lib/languages'
import { COLORS, accentBase, accentSoft, accentStrong } from '@/lib/theme'
import { useT, useUiLang, useUserInitial } from '@/components/i18n/I18nProvider'
import { Icon } from '@/components/Shared/Icon'
import type { Language } from '@/types'

export function Header({
  activeLang,
  learningLanguages,
  streakDays,
  dueCount,
  focus,
}: {
  /** Pantallas de concentración (lector): en el celular no hay cabecera ni barra inferior. */
  focus?: boolean
  activeLang?: Language
  learningLanguages?: Language[]
  streakDays?: number
  dueCount?: number
}) {
  const t = useT()
  const uiLang = useUiLang()
  const initial = useUserInitial()
  const router = useRouter()
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<'lang' | 'user' | null>(null)
  const [switching, startSwitch] = useTransition()
  const headerRef = useRef<HTMLElement>(null)
  const active = activeLang ? languageInfo(activeLang) : undefined
  const otherLangs = (learningLanguages ?? []).filter((code) => code !== activeLang)

  // Un solo menú abierto a la vez; se cierra con clic fuera, Escape o al navegar.
  useEffect(() => {
    if (!openMenu) return
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [openMenu])

  // Cambiar de idioma no te saca de la pantalla actual. Única excepción: el Lector, donde el texto
  // abierto está en el idioma anterior y quedarse no mostraría ningún efecto del cambio.
  function switchLanguage(code: Language) {
    setOpenMenu(null)
    startSwitch(async () => {
      await setActiveLang(code)
      if (pathname.startsWith('/reader')) router.push('/library')
    })
  }

  return (
    <>
    {activeLang && <style>{`:root{--accent:${accentBase(activeLang)};--accent-soft:${accentSoft(activeLang)};--accent-strong:${accentStrong(activeLang)}}`}</style>}
    <SideBar pathname={pathname} activeLang={activeLang} others={otherLangs} streakDays={streakDays} dueCount={dueCount} onLang={switchLanguage} />
    {!focus && (
    <>
    <header
      ref={headerRef}
      className="sticky top-0 z-30 mx-auto flex h-[66px] w-full lg:!hidden items-center justify-between gap-3 px-4 sm:px-8"
      style={{ background: '#fff', borderBottom: '1px solid var(--line)' }}
    >
      <Link href="/today" className="flex shrink-0 items-center gap-2.5">
        <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 4C25 8 27 18 16 28C5 18 7 8 16 4Z" fill="var(--accent)" />
          <path d="M16 9V24M16 15L11 11M16 21L21 17" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <span className="font-jakarta hidden text-[19px] font-extrabold sm:inline" style={{ color: 'var(--accent)' }}>
          LingoLeaf
        </span>
      </Link>

      <nav className="hidden items-center gap-5 md:flex">
        {[
          { href: '/today', label: t('nav_home'), badge: undefined as number | undefined },
          { href: '/course', label: t('nav_course'), badge: undefined },
          { href: '/library', label: 'Leer', badge: undefined },
          { href: '/review', label: t('nav_review'), badge: dueCount },
        ].map((item) => {
          const current = pathname === item.href || (item.href === '/library' && pathname.startsWith('/reader'))
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current ? 'page' : undefined}
              className="flex items-center gap-1.5 py-[22px] text-sm font-semibold"
              style={{
                color: '#14181C',
                boxShadow: current ? `inset 0 -3px 0 ${accentBase(activeLang)}` : undefined,
              }}
            >
              {item.label}
              {!!item.badge && (
                <span
                  className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10.5px] font-bold text-white"
                  style={{ background: 'oklch(58% 0.20 25)' }}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3.5">
        {typeof streakDays === 'number' && (
          <div
            className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 sm:px-3"
            style={{ background: 'oklch(92% 0.05 40)' }}
          >
            <Icon name="flame" size={15} strokeWidth={2.2} style={{ color: 'oklch(58% 0.17 40)' }} />
            <span className="text-sm font-bold" style={{ color: 'oklch(42% 0.14 40)' }}>
              {streakDays}
            </span>
          </div>
        )}

        {active && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'lang' ? null : 'lang')}
              aria-haspopup="menu"
              aria-expanded={openMenu === 'lang'}
              className="flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5"
              style={{ background: '#fff', border: '1px solid rgba(20,24,28,0.14)', opacity: switching ? 0.6 : 1 }}
            >
              <span className="text-[15px]">{active.flag}</span>
              <span className="hidden text-sm sm:inline">{languageName(activeLang as Language, uiLang)}</span>
              <span className="text-[11px]" style={{ color: '#6B6E76' }}>
                ▾
              </span>
            </button>
            {openMenu === 'lang' && (
              <div
                role="menu"
                onClick={() => setOpenMenu(null)}
                className="absolute right-0 top-[44px] z-40 w-[190px] rounded-2xl p-2"
                style={{ background: '#fff', boxShadow: '0 12px 30px rgba(20,24,28,0.18)' }}
              >
                {otherLangs.map((code) => {
                  const info = languageInfo(code)
                  if (!info) return null
                  return (
                    <button
                      key={code}
                      type="button"
                      role="menuitem"
                      onClick={() => switchLanguage(code)}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm"
                      style={{ color: '#14181C' }}
                    >
                      <span className="text-[15px]">{info.flag}</span>
                      {languageName(code, uiLang)}
                    </button>
                  )
                })}
                <Link
                  href="/profile"
                  className="mt-1 block rounded-lg px-3 py-2.5 text-left text-sm font-semibold"
                  style={{ color: COLORS.mossMid, borderTop: otherLangs.length > 0 ? '1px solid rgba(20,24,28,0.08)' : undefined }}
                >
                  {t('nav_add_language')}
                </Link>
              </div>
            )}
          </div>
        )}

        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'user' ? null : 'user')}
            aria-haspopup="menu"
            aria-expanded={openMenu === 'user'}
            aria-label={t('nav_profile')}
            className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full font-jakarta font-bold text-white"
            style={{ background: 'var(--accent)' }}
          >
            {initial || (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0" />
              </svg>
            )}
          </button>
          {openMenu === 'user' && (
          <div
            role="menu"
            onClick={() => setOpenMenu(null)}
            className="absolute right-0 top-[44px] z-40 w-[200px] rounded-2xl p-2"
            style={{ background: '#fff', boxShadow: '0 12px 30px rgba(20,24,28,0.18)' }}
          >
            <Link href="/profile" className="block rounded-lg px-3 py-2.5 text-left text-sm" style={{ color: '#14181C' }}>
              {t('nav_profile')}
            </Link>
            <Link href="/stats" className="block rounded-lg px-3 py-2.5 text-left text-sm" style={{ color: '#14181C' }}>
              {t('nav_stats')}
            </Link>
            {[['/vocabulary', t('nav_vocabulary')], ['/dictionary', t('nav_dictionary')], ['/practice', t('nav_practice')], ['/videos', t('nav_videos')]].map(([href, label]) => (
              <Link key={href} href={href} className="block rounded-lg px-3 py-2.5 text-left text-sm" style={{ color: '#14181C' }}>
                {label}
              </Link>
            ))}
            <Link href="/add" className="block rounded-lg px-3 py-2.5 text-left text-sm" style={{ color: '#14181C' }}>
              {t('nav_add_content')}
            </Link>
            <form action={signOut}>
              <button
                type="submit"
                className="block w-full rounded-lg px-3 py-2.5 text-left text-sm"
                style={{ color: 'oklch(58% 0.20 25)' }}
              >
                {t('nav_sign_out')}
              </button>
            </form>
          </div>
          )}
        </div>
      </div>
    </header>
    <BottomNav pathname={pathname} activeLang={activeLang} dueCount={dueCount} />
    </>
    )}
    </>
  )
}

// En PC la navegación es una barra lateral con todo a la vista.
function SideBar({ pathname, activeLang, others, streakDays, dueCount, onLang }: { pathname: string; activeLang?: Language; others: Language[]; streakDays?: number; dueCount?: number; onLang: (code: Language) => void }) {
  const t = useT()
  const uiLang = useUiLang()
  const initial = useUserInitial()
  const main = [
    { href: '/today', icon: NAV_ICONS.home, label: t('nav_home'), on: pathname === '/today' || pathname === '/game' },
    { href: '/course', icon: NAV_ICONS.course, label: t('nav_course'), on: pathname.startsWith('/course') || pathname === '/level' || pathname === '/mistakes' },
    { href: '/library', icon: NAV_ICONS.library, label: 'Leer', on: pathname === '/library' || pathname.startsWith('/reader') || pathname === '/add' },
    { href: '/review', icon: NAV_ICONS.review, label: t('nav_review'), on: pathname === '/review', badge: dueCount },
  ]
  const more = [['/vocabulary', t('nav_vocabulary')], ['/dictionary', t('nav_dictionary')], ['/practice', t('nav_practice')], ['/videos', t('nav_videos')], ['/stats', t('nav_stats')]]
  const active = activeLang ? languageInfo(activeLang) : undefined
  return (
    <aside className="lf-side fixed inset-y-0 left-0 z-30 hidden w-[232px] flex-col overflow-y-auto border-r bg-white px-4 py-5 lg:flex" style={{ borderColor: 'var(--line)' }}>
      <Link href="/today" className="mb-6 flex items-center gap-2.5 px-2">
        <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 4C25 8 27 18 16 28C5 18 7 8 16 4Z" fill="var(--accent)" />
          <path d="M16 9V24M16 15L11 11M16 21L21 17" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <span className="text-xl font-extrabold" style={{ color: 'var(--accent)' }}>LingoLeaf</span>
      </Link>
      <nav aria-label={t('nav_main_aria')} className="flex flex-col gap-1">
        {main.map((item) => (
          <Link key={item.href} href={item.href} aria-current={item.on ? 'page' : undefined} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-bold" style={item.on ? { background: 'var(--accent)', color: '#fff' } : undefined}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{item.icon}</svg>
            <span className="flex-1">{item.label}</span>
            {!!item.badge && <span className="rounded-full px-1.5 text-[11px] font-extrabold" style={{ background: 'var(--lime)', color: 'var(--accent-strong)' }}>{item.badge}</span>}
          </Link>
        ))}
      </nav>
      <nav className="mt-4 flex flex-col border-t pt-3" style={{ borderColor: 'var(--line)' }}>
        {more.map(([href, label]) => (
          <Link key={href} href={href} className="rounded-lg px-3 py-1.5 text-sm font-semibold" style={{ color: pathname === href ? 'var(--accent)' : 'var(--muted)', background: pathname === href ? 'var(--accent-soft)' : undefined }}>{label}</Link>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-2 pt-5">
        {typeof streakDays === 'number' && (
          <p className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-extrabold" style={{ background: '#fdf0e6', color: '#c2571a' }}>
            <Icon name="flame" size={16} strokeWidth={2.2} /> {streakDays} {streakDays === 1 ? 'día seguido' : 'días seguidos'}
          </p>
        )}
        {active && (
          <details className="rounded-xl border text-sm" style={{ borderColor: 'var(--line)' }}>
            <summary className="list-none px-3 py-2 font-bold">{active.flag} {languageName(activeLang as Language, uiLang)} ▾</summary>
            {others.map((code) => (
              <button key={code} type="button" onClick={() => onLang(code)} className="block w-full px-3 py-2 text-left">{languageInfo(code)?.flag} {languageName(code, uiLang)}</button>
            ))}
            <Link href="/profile" className="block px-3 py-2 font-semibold" style={{ color: 'var(--accent)' }}>{t('nav_add_language')}</Link>
          </details>
        )}
        <div className="flex items-center gap-2.5 px-1 pt-1">
          <Link href="/profile" aria-label={t('nav_profile')} className="flex h-9 w-9 items-center justify-center rounded-full font-bold text-white" style={{ background: 'var(--accent)' }}>{initial || '·'}</Link>
          <Link href="/profile" className="flex-1 text-sm font-semibold">{t('nav_profile')}</Link>
          <form action={signOut}>
            <button type="submit" className="text-xs underline" style={{ color: 'var(--muted)' }}>{t('nav_sign_out')}</button>
          </form>
        </div>
      </div>
    </aside>
  )
}

const NAV_ICONS = {
  home: <path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9Z" />,
  library: <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 23H20" />,
  review: <path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 3v5h5M4 13a8 8 0 0 0 14.5 4.5L20 16m0 5v-5h-5" />,
  course: <path d="M12 4 2 9l10 5 10-5-10-5ZM6 11.5V17c3 2.5 9 2.5 12 0v-5.5" />,
}

// Navegación inferior fija para móvil (en escritorio la navegación vive en el header).
function BottomNav({ pathname, activeLang, dueCount }: { pathname: string; activeLang?: Language; dueCount?: number }) {
  const t = useT()
  const items = [
    { href: '/today', icon: NAV_ICONS.home, label: t('nav_home'), match: (p: string) => p === '/today' || p === '/game' },
    { href: '/course', icon: NAV_ICONS.course, label: t('nav_course'), match: (p: string) => p.startsWith('/course') || p === '/level' || p === '/mistakes' },
    { href: '/library', icon: NAV_ICONS.library, label: 'Leer', match: (p: string) => p === '/library' || p.startsWith('/reader') },
    { href: '/review', icon: NAV_ICONS.review, label: t('nav_review'), match: (p: string) => p === '/review', badge: dueCount },
  ]
  const accent = accentBase(activeLang)
  return (
    <nav
      aria-label={t('nav_main_aria')}
      className="lf-bottom-nav fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 md:hidden"
      style={{
        background: 'rgba(250,250,251,0.96)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(20,24,28,0.12)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {items.map((item) => {
        const current = item.match(pathname)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? 'page' : undefined}
            className="relative flex h-[62px] flex-col items-center justify-center gap-1 text-[10.5px] font-semibold"
            style={{ color: current ? accent : '#6B6E76' }}
          >
            {current && <span className="absolute left-1/2 top-0 h-[3px] w-8 -translate-x-1/2 rounded-b-full" style={{ background: accent }} />}
            <span className="relative">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={current ? 2.1 : 1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {item.icon}
              </svg>
              {!!item.badge && (
                <span
                  className="absolute -right-2.5 -top-1.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold text-white"
                  style={{ background: 'oklch(58% 0.20 25)' }}
                >
                  {item.badge}
                </span>
              )}
            </span>
            <span className="max-w-full truncate px-1">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
