'use client'

import { useState } from 'react'
import { addText } from '@/app/actions/texts'
import { useFormActionState } from '@/lib/useFormActionState'
import { LANGUAGES, languageName } from '@/lib/languages'
import { useT, useUiLang } from '@/components/i18n/I18nProvider'
import { authInputStyle, authButtonStyle } from '@/components/Auth/authStyles'
import { COLORS, accentBase } from '@/lib/theme'
import { Icon } from '@/components/Shared/Icon'
import type { Language } from '@/types'

export function PasteTextForm({ defaultLanguage }: { defaultLanguage: Language }) {
  const t = useT()
  const uiLang = useUiLang()
  const [state, onSubmit, pending] = useFormActionState(addText)
  const [coverName, setCoverName] = useState<string | null>(null)

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3.5" style={{ maxWidth: 560 }}>
      <input name="title" placeholder={t('add_title_ph')} required style={authInputStyle} />
      <div className="flex flex-col gap-3 sm:flex-row">
        <select name="language" defaultValue={defaultLanguage} style={{ ...authInputStyle, marginBottom: 0 }}>
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.flag} {languageName(l.code, uiLang)}
            </option>
          ))}
        </select>
        <select name="level" defaultValue="auto" style={{ ...authInputStyle, marginBottom: 0 }}>
          <option value="auto">{t('add_level_auto')}</option>
          {['A1', 'A2', 'B1', 'B2', 'C1'].map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
      </div>
      <textarea
        name="content"
        placeholder={t('add_paste_ph', { min: 15 })}
        required
        rows={10}
        style={{ ...authInputStyle, marginBottom: 0, resize: 'vertical', fontFamily: 'inherit' }}
      />
      <div>
        <p className="mb-1 block text-xs font-semibold" style={{ color: COLORS.muted }}>
          {t('add_cover_label')}
        </p>
        {/* Input nativo oculto: su botón sale en el idioma del navegador ("Choose File"). */}
        <label
          className="flex cursor-pointer items-center gap-3 focus-within:ring-2 focus-within:ring-[#14181C]"
          style={{ ...authInputStyle, marginBottom: 0, padding: '8px 10px' }}
        >
          <input
            type="file"
            name="cover"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0]
              const big = !!file && file.size > 2 * 1024 * 1024
              if (big) e.target.value = ''
              setCoverName(big ? 'La imagen pesa más de 2 MB, elige otra' : (file?.name ?? null))
            }}
          />
          <span className="flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white" style={{ background: COLORS.ink }}>
            <Icon name="image" size={14} />
            {t('add_cover_choose')}
          </span>
          <span className="truncate text-sm" style={{ color: coverName ? COLORS.ink : COLORS.muted }}>
            {coverName ?? t('add_cover_none')}
          </span>
        </label>
      </div>

      {state?.error && (
        <p role="alert" className="text-sm" style={{ color: 'oklch(58% 0.20 25)' }}>
          {t(state.error, state.vars)}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="font-jakarta self-start"
        style={{ ...authButtonStyle(accentBase(defaultLanguage)), width: 'auto', padding: '12px 28px', marginTop: 4 }}
      >
        {pending ? t('common_saving') : t('add_save')}
      </button>
    </form>
  )
}
