'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { TextCoverArt } from '@/components/Library/TextCoverArt'
import { COLORS, CARD_RADIUS, pillButtonStyle, accentSoft } from '@/lib/theme'
import { DeleteText } from '@/components/Library/DeleteText'
import { useT } from '@/components/i18n/I18nProvider'
import type { Language, Level } from '@/types'

interface CardText {
  id: string
  title: string
  level: Level
  word_count: number
  cover_url?: string | null
  own?: boolean
  knownPct: number
  pctLabel: string
}

const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1']

export function LibraryGrid({
  texts,
  language,
  accent,
  accentStrongColor,
}: {
  texts: CardText[]
  language: Language
  accent: string
  accentStrongColor: string
}) {
  const t = useT()
  const [levelFilter, setLevelFilter] = useState<Level | 'all'>('all')

  const availableLevels = useMemo(
    () => LEVELS.filter((lvl) => texts.some((t) => t.level === lvl)),
    [texts]
  )
  const filtered = levelFilter === 'all' ? texts : texts.filter((t) => t.level === levelFilter)

  return (
    <div className="px-5 sm:px-8">
      {availableLevels.length > 1 && (
        <div className="lf-scroll-x -mx-5 mb-5 flex gap-2 px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <button type="button" onClick={() => setLevelFilter('all')} style={{ ...pillButtonStyle(levelFilter === 'all', accent), flexShrink: 0, whiteSpace: 'nowrap' }}>
            {t('library_all_levels')}
          </button>
          {availableLevels.map((lvl) => (
            <button key={lvl} type="button" onClick={() => setLevelFilter(lvl)} style={{ ...pillButtonStyle(levelFilter === lvl, accent), flexShrink: 0 }}>
              {lvl}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        <Link
          href="/add"
          className="lf-tap lf-card relative flex min-h-[96px] flex-row items-center gap-4 overflow-hidden px-4 py-3 text-left sm:min-h-[230px] sm:flex-col sm:items-center sm:justify-end sm:gap-1.5 sm:px-5 sm:pb-6 sm:pt-0 sm:text-center"
          style={{
            borderRadius: CARD_RADIUS,
            background: `linear-gradient(160deg, ${accentSoft(language)} 0%, #fff 85%)`,
            border: `2px dashed ${accent}`,
          }}
        >
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl font-light text-white"
            style={{ background: accent, }}
          >
            +
          </span>
          <span className="flex flex-col sm:items-center">
            <span className="font-jakarta text-[15px] font-extrabold sm:mt-1" style={{ color: accentStrongColor }}>
              {t('library_add_content')}
            </span>
            <span className="text-[12.5px]" style={{ color: COLORS.muted }}>
              {t('library_add_hint')}
            </span>
          </span>
        </Link>

        {filtered.map((text) => (
          <div
            key={text.id}
            className="lf-card relative flex flex-row overflow-hidden sm:flex-col"
            style={{ background: COLORS.creamCard, borderRadius: CARD_RADIUS, border: '1px solid rgba(20,24,28,0.08)' }}
          >
            {/* Enlace que cubre la tarjeta entera; vive aparte del botón "Leer" para que su efecto de
                presionado (transform) no encoja el área clicable. */}
            <Link href={`/reader/${text.id}`} aria-hidden="true" tabIndex={-1} className="absolute inset-0 z-0" />
            <div className="w-[104px] shrink-0 overflow-hidden sm:h-[170px] sm:w-auto">
              <TextCoverArt textId={text.id} language={language} coverUrl={text.cover_url} title={text.title} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1.5 px-3.5 py-3 sm:gap-2.5 sm:px-[18px] sm:pb-5 sm:pt-[18px]">
              <h3 className="font-jakarta line-clamp-2 text-[15px] sm:text-base" style={{ fontWeight: 700, color: COLORS.ink }}>
                {text.title}
              </h3>
              <div className="flex items-center gap-2 text-[12.5px]" style={{ color: COLORS.muted }}>
                <span>{t('library_level')} {text.level}</span>
                <span>·</span>
                <span>{text.word_count} {t('library_words')}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <div
                  className="h-1.5 overflow-hidden rounded-full"
                  style={{ background: 'rgba(20,24,28,0.08)' }}
                  role="progressbar"
                  aria-valuenow={text.knownPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={text.pctLabel}
                >
                  <div className="h-full rounded-full" style={{ width: `${text.knownPct}%`, background: accent }} />
                </div>
                <span className="text-[12.5px] font-semibold" style={{ color: COLORS.muted }}>
                  {text.pctLabel}
                </span>
              </div>
              <Link
                href={`/reader/${text.id}`}
                className="lf-tap font-jakarta relative z-10 mt-1 w-full rounded-full py-2 text-center text-[13px] font-bold text-white sm:mt-1.5 sm:py-2.5 sm:text-sm"
                style={{ background: accent }}
              >
                {t('library_read')}
              </Link>
              {text.own && <DeleteText id={text.id} title={text.title} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
