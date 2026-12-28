'use client'

import { useState } from 'react'
import { COLORS } from '@/lib/theme'
import { useT } from '@/components/i18n/I18nProvider'
import { ListenButton } from '@/components/Audio/ListenButton'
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
  language,
  onSave,
  onMarkKnown,
  onRemove,
  saving,
}: {
  word: string
  translation?: string
  pinyin?: string
  dictionary?: string
  onEdit?: (value: string) => void
  loading?: boolean
  level?: number
  status?: WordStatus
  language: string
  onSave?: () => void
  onMarkKnown?: () => void
  onRemove?: () => void
  saving?: boolean
}) {
  const t = useT()
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <span role="dialog" aria-label={word} className="lf-sheet lf-word-bubble block cursor-auto text-left font-sans text-[15px] font-normal normal-case leading-normal">
      <strong className="font-jakarta block" style={{ color: COLORS.ink, fontSize: 22 }}>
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
        <ListenButton word={word} language={language} />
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
