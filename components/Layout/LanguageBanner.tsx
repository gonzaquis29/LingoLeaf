import type { ReactNode } from 'react'
import Link from 'next/link'
import { languageInfo, languageName } from '@/lib/languages'
import type { UiLang } from '@/lib/i18n/dict'
import { Icon, type IconName } from '@/components/Shared/Icon'
import type { Language } from '@/types'

export interface BannerStat {
  text: string
  icon?: IconName
  href?: string
}

// Cabecera estándar de cada pantalla: idioma activo, título y cifras.
export function PageBanner({
  language,
  uiLang,
  title,
  subtitle,
  eyebrow,
  stats,
  children,
  className = 'mb-6',
}: {
  language: Language
  uiLang: UiLang
  title: string
  subtitle?: string
  eyebrow?: string
  stats?: BannerStat[]
  children?: ReactNode
  className?: string
}) {
  const info = languageInfo(language)
  const chip = 'lf-chip flex shrink-0 items-center gap-1.5 whitespace-nowrap'
  return (
    <div className={`px-5 pt-6 sm:px-8 ${className}`}>
      <p className="text-[13px] font-bold" style={{ color: 'var(--accent)' }}>
        {eyebrow ?? (info && `${info.flag} ${languageName(language, uiLang)}`)}
      </p>
      <h1 className="text-[30px] font-extrabold leading-tight">{title}</h1>
      {subtitle && <p className="mt-1 text-[15px]" style={{ color: 'var(--muted)' }}>{subtitle}</p>}
      {stats && stats.length > 0 && (
        <ul className="lf-scroll-x -mx-5 mt-3 flex gap-2 px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {stats.map((stat) => {
            const body = (
              <>
                {stat.icon && <Icon name={stat.icon} size={15} strokeWidth={2.2} />}
                <span>{stat.text}</span>
                {stat.href && <span aria-hidden="true">→</span>}
              </>
            )
            return (
              <li key={stat.text}>
                {stat.href ? <Link href={stat.href} className={`lf-tap ${chip}`}>{body}</Link> : <span className={chip}>{body}</span>}
              </li>
            )
          })}
        </ul>
      )}
      {children}
    </div>
  )
}
