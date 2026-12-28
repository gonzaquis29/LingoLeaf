'use client'

import { useState } from 'react'
import { COLORS } from '@/lib/theme'
import { useT } from '@/components/i18n/I18nProvider'
import { Icon } from '@/components/Shared/Icon'
import type { WordStatus } from '@/types'

export function WordBubble({
  word,
  translation,
  pinyin,
  dictionary,
  onEdit,
  loading,
  level,
  status,
  onSpeak,
  onSave,
  onMarkKnown,
  onRemove,
  saving,
  above = false,
  shift = 0,
}: {
  word: string
  translation?: string
  pinyin?: string
  dictionary?: string
  onEdit?: (value: string) => void
  loading?: boolean
  level?: number
  status?: WordStatus
  onSpeak?: () => void
  onSave?: () => void
  onMarkKnown?: () => void
  onRemove?: () => void
  saving?: boolean
  above?: boolean
  shift?: number
}) {
  const t = useT()
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <span
      className={`lf-word-bubble absolute left-1/2 z-20 w-52 rounded-xl p-3.5 text-left text-sm normal-case ${above ? 'bottom-full mb-2.5' : 'top-full mt-2.5'}`}
      style={{
        background: '#fff',
        boxShadow: '0 12px 30px rgba(20,24,28,0.18)',
        transform: `translateX(calc(-50% + ${shift}px))`,
      }}
    >
      <span
        className={`absolute h-3 w-3 -translate-x-1/2 rotate-45 ${above ? '-bottom-1.5' : '-top-1.5'}`}
        style={{
          left: `calc(50% - ${shift}px)`,
          background: '#fff',
          boxShadow: above ? '3px 3px 4px -3px rgba(20,24,28,0.12)' : '-3px -3px 4px -3px rgba(20,24,28,0.12)',
        }}
        aria-hidden="true"
      />
      <strong className="font-jakarta block" style={{ color: COLORS.ink, fontSize: 14.5 }}>
        {word}
      </strong>
      {pinyin && (
        <span className="block" style={{ color: COLORS.ink }}>
          {pinyin}
        </span>
      )}
      {draft === null ? (
        <span className="mt-0.5 block" style={{ color: COLORS.muted }}>
          {loading ? t('bubble_translating') : translation || t('bubble_not_found')}{' '}
          {onEdit && !loading && (
            <button type="button" onClick={() => setDraft(translation ?? '')} className="text-xs underline">
              {t('bubble_edit')}
            </button>
          )}
        </span>
      ) : (
        <form
          className="mt-1 flex gap-1"
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) onEdit?.(draft.trim())
            setDraft(null)
          }}
        >
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label={t('bubble_edit')}
            className="min-w-0 flex-1 rounded-md px-2 py-1 text-sm"
            style={{ border: '1px solid rgba(20,24,28,0.2)', color: COLORS.ink }}
          />
          <button type="submit" className="text-xs font-bold underline">
            {t('vocab_save')}
          </button>
        </form>
      )}
      {dictionary && (
        <span className="mt-1 block text-xs" style={{ color: COLORS.muted }}>
          {t('bubble_dictionary')}: {dictionary}
        </span>
      )}
      {status === 'learning' && level && (
        <span className="mt-1 block text-xs font-semibold" style={{ color: COLORS.stateLearning }}>
          {t('bubble_learning_level', { n: level })}
        </span>
      )}
      {status === 'known' && (
        <span className="mt-1 block text-xs font-semibold" style={{ color: COLORS.stateKnown }}>
          {t('bubble_known')}
        </span>
      )}
      {onSave && !loading && (
        <span className="mt-1.5 block text-xs leading-snug" style={{ color: COLORS.muted }}>
          {t('bubble_hint')}
        </span>
      )}
      <span className="mt-2.5 flex flex-wrap items-center gap-2">
        {onSpeak && (
          <button
            type="button"
            onClick={onSpeak}
            className="flex items-center rounded-full px-2.5 py-1.5 text-xs"
            aria-label={t('bubble_listen')}
            style={{ background: COLORS.mossSoft, color: COLORS.ink }}
          >
            <Icon name="speaker" size={15} />
          </button>
        )}
        {onSave && (
          <button
            type="button"
            onClick={onSave}
            disabled={saving}
            className="font-jakarta rounded-full px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60"
            style={{ background: COLORS.mossMid }}
          >
            {saving ? t('bubble_saving') : t('bubble_add')}
          </button>
        )}
        {onMarkKnown && (
          <button
            type="button"
            onClick={onMarkKnown}
            disabled={saving}
            className="rounded-full px-3 py-1.5 text-xs font-semibold disabled:opacity-60"
            style={{ border: '1px solid rgba(20,24,28,0.2)', color: COLORS.ink }}
          >
            {t('bubble_already_know')}
          </button>
        )}
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            disabled={saving}
            className="rounded-full px-3 py-1.5 text-xs font-semibold underline disabled:opacity-60"
            style={{ color: COLORS.stateNew }}
          >
            {t('bubble_remove')}
          </button>
        )}
      </span>
    </span>
  )
}
