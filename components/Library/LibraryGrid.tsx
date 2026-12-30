'use client'

import { useState } from 'react'
import Link from 'next/link'
import { textPhoto } from '@/lib/photos'
import { Photo } from '@/components/Shared/Photo'
import { DeleteText } from '@/components/Library/DeleteText'
import { useNext, type PathUnit } from '@/components/Home/Path'
import { levelStep } from '@/lib/languages'
import { t } from '@/lib/i18n/t'
import type { Language } from '@/types'

interface CardText {
  id: string
  title: string
  level: string
  levelText: string
  word_count: number
  cover_url?: string | null
  own?: boolean
  read: boolean
  knownPct: number
  detail: string
}

// Qué tan cerca está de tu nivel en el curso. Con pocas palabras guardadas, el porcentaje solo desanima.
const FIT = ['Para tu nivel', 'Un paso más', 'Para más adelante']

export function LibraryGrid({ texts, language, lessons }: { texts: CardText[]; language: Language; lessons: PathUnit[] }) {
  const { next } = useNext(language, lessons)
  const mine = levelStep(next?.level ?? lessons.at(-1)?.level ?? 'A1')
  const fit = (level: string) => Math.min(2, Math.max(0, levelStep(level) - mine))
  const [level, setLevel] = useState<string | null>(null)
  const levels = [...new Map(texts.map((x) => [x.level, x.levelText]))]
  const shown = texts.filter((x) => !level || x.level === level)

  return (
    <div>
      {levels.length > 1 && (
        <div className="lf-scroll-x -mx-4 mb-5 flex gap-2 px-4 lg:mx-0 lg:px-0" role="group" aria-label={t('library_level')}>
          {[[null, t('library_all_levels')] as const, ...levels].map(([code, name]) => (
            <button key={name} type="button" aria-pressed={level === code} onClick={() => setLevel(code)} className="lf-chip lf-pick shrink-0">{name}</button>
          ))}
        </div>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((text) => (
          <li key={text.id} className="lf-panel lf-card relative flex !p-0 sm:flex-col">
            <div className="w-[112px] shrink-0 overflow-hidden rounded-l-[21px] sm:h-[160px] sm:w-auto sm:rounded-b-none sm:rounded-t-[21px]">
              <Photo src={text.cover_url || textPhoto(text.title, language)} sizes="(min-width: 640px) 33vw, 112px" className="h-full w-full object-cover" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-4">
              <p className="text-xs font-bold" style={{ color: 'var(--accent)' }}>{text.own ? '' : `${FIT[fit(text.level)]} · `}{text.levelText} · {text.word_count} {t('library_words')}{text.read && ` · ✓ ${t('library_read_done')}`}</p>
              <h2 className="text-lg font-bold leading-tight" lang={language}>
                <Link href={`/reader/${text.id}`} className="after:absolute after:inset-0">{text.title}</Link>
              </h2>
              <div className="lf-meter mt-auto" aria-hidden="true"><i style={{ width: `${text.knownPct}%` }} /></div>
              <p className="text-xs" style={{ color: 'var(--muted)' }}>{text.detail}</p>
              {text.own && <DeleteText id={text.id} title={text.title} />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
