'use client'

import { useState } from 'react'
import { COLORS } from '@/lib/theme'
import { t } from '@/lib/i18n/t'
import { ListenButton } from '@/components/Audio/ListenButton'
import type { WordStatus } from '@/types'

const small = 'inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-bold disabled:opacity-60'

// Ficha de la palabra tocada: significado, sonido y qué hacer con ella.
export function WordBubble({ word, translation, pinyin, dictionary, onEdit, loading, level, status, language, onSave, onMarkKnown, onRemove, onClose, saving }: {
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
  onClose: () => void
  saving?: boolean
}) {
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <span role="dialog" aria-label={word} lang="es" className="lf-sheet lf-word-bubble block cursor-auto text-left text-base font-normal leading-normal" style={{ color: COLORS.ink }}>
      <span className="flex items-start justify-between gap-3">
        <span className="min-w-0">
          <strong lang={language} className="block break-words text-xl">{word}</strong>
          {pinyin && <span className="block">{pinyin}</span>}
        </span>
        <span className="flex shrink-0 items-start gap-1">
          <ListenButton word={word} language={language} />
          <button type="button" onClick={onClose} aria-label="Cerrar" className="h-11 w-11 text-lg">✕</button>
        </span>
      </span>
      {draft === null ? (
        <span className="mt-1 block" style={{ color: COLORS.muted }}>
          {loading ? t('bubble_translating') : translation || t('bubble_not_found')}{' '}
          {onEdit && !loading && <button type="button" onClick={() => setDraft(translation ?? '')} className="py-1 text-sm underline">{translation ? t('bubble_edit') : 'Escribir el significado'}</button>}
        </span>
      ) : (
        <form
          className="mt-2 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) onEdit?.(draft.trim())
            setDraft(null)
          }}
        >
          <input autoFocus value={draft} maxLength={200} onChange={(e) => setDraft(e.target.value)} aria-label="Significado" className="lf-option min-w-0 flex-1 px-3 py-2 text-base" />
          <button type="submit" className={small} style={{ background: COLORS.mossSoft }}>{t('vocab_save')}</button>
        </form>
      )}
      {dictionary && <span className="mt-1 block text-sm" style={{ color: COLORS.muted }}>{t('bubble_dictionary')}: {dictionary}</span>}
      {status === 'learning' && level && <span className="mt-1 block text-sm font-semibold" style={{ color: COLORS.stateLearning }}>{t('bubble_learning_level', { n: level })}</span>}
      {status === 'known' && <span className="mt-1 block text-sm font-semibold" style={{ color: COLORS.stateKnown }}>{t('bubble_known')}</span>}
      <span className="mt-3 flex flex-wrap items-center gap-2">
        {onSave && <button type="button" onClick={onSave} disabled={saving} className={`${small} text-white`} style={{ background: COLORS.mossMid }}>{saving ? t('bubble_saving') : t('bubble_add')}</button>}
        {onMarkKnown && <button type="button" onClick={onMarkKnown} disabled={saving} className={`${small} border`} style={{ borderColor: 'var(--line)' }}>{t('bubble_already_know')}</button>}
        {onRemove && <button type="button" onClick={onRemove} disabled={saving} className={`${small} underline`} style={{ color: 'var(--danger)' }}>{t('bubble_remove')}</button>}
      </span>
    </span>
  )
}
