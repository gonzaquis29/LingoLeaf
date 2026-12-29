'use client'

import { useState } from 'react'
import { addText } from '@/app/actions/texts'
import { useFormActionState } from '@/lib/useFormActionState'
import { t } from '@/lib/i18n/t'
import { Field, FormError, TextArea } from '@/components/Shared/Field'
import { TextOptions } from '@/components/Add/TextOptions'
import { Icon } from '@/components/Shared/Icon'
import type { Language } from '@/types'

export function PasteTextForm({ defaultLanguage }: { defaultLanguage: Language }) {
  const [state, onSubmit, pending] = useFormActionState(addText)
  const [cover, setCover] = useState<string | null>(null)

  return (
    <form onSubmit={onSubmit} className="flex max-w-[640px] flex-col gap-4">
      <Field name="title" label={t('add_title_ph')} required maxLength={200} />
      <TextOptions language={defaultLanguage} />
      <TextArea name="content" label="Texto" placeholder={t('add_paste_ph', { min: 15 })} required rows={10} maxLength={60000} />
      {/* El control nativo va oculto: su botón sale en el idioma del navegador. */}
      <label className="lf-option flex cursor-pointer items-center gap-3 px-4 py-3 text-sm focus-within:outline-2">
        <input
          type="file"
          name="cover"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          aria-label={t('add_cover_label')}
          onChange={(e) => {
            const file = e.target.files?.[0]
            const big = !!file && file.size > 2 * 1024 * 1024
            if (big) e.target.value = ''
            setCover(big ? 'La imagen pesa más de 2 MB, elige otra' : (file?.name ?? null))
          }}
        />
        <Icon name="image" size={18} />
        <span className="font-bold">{t('add_cover_choose')}</span>
        <span className="truncate" style={{ color: 'var(--muted)' }}>{cover ?? t('add_cover_label')}</span>
      </label>
      <FormError>{state?.error && t(state.error, state.vars)}</FormError>
      <button type="submit" disabled={pending} className="lf-btn self-start">{pending ? t('common_saving') : t('add_save')}</button>
    </form>
  )
}
