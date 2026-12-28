'use client'

import { useState } from 'react'
import { addText } from '@/app/actions/texts'
import { useFormActionState } from '@/lib/useFormActionState'
import { LANGUAGES, languageInfo, languageName } from '@/lib/languages'
import { useT, useUiLang } from '@/components/i18n/I18nProvider'
import type { ErrorKey } from '@/lib/i18n/dict'
import { authInputStyle, authButtonStyle } from '@/components/Auth/authStyles'
import { accentBase, COLORS } from '@/lib/theme'
import type { Language } from '@/types'

interface Preview {
  title: string
  content: string
  language: Language
  wordCount: number
}

export function UrlImportForm({ defaultLanguage }: { defaultLanguage: Language }) {
  const t = useT()
  const uiLang = useUiLang()
  const [url, setUrl] = useState('')
  const [preview, setPreview] = useState<Preview | null>(null)
  const [fetchError, setFetchError] = useState<ErrorKey | null>(null)
  const [loading, setLoading] = useState(false)
  const [state, onSubmit, pending] = useFormActionState(addText)

  async function handleExtract() {
    setLoading(true)
    setFetchError(null)
    try {
      const res = await fetch('/api/extract-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      const data = await res.json()
      if (!res.ok) {
        setFetchError((data.error as ErrorKey) || 'err_url_extract')
        return
      }
      setPreview(data)
    } catch {
      setFetchError('err_url_unreachable')
    } finally {
      setLoading(false)
    }
  }

  if (!preview) {
    return (
      <div className="flex flex-col gap-3.5" style={{ maxWidth: 560 }}>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={t('add_url_ph')}
          style={authInputStyle}
        />
        {fetchError && (
          <p role="alert" className="text-sm" style={{ color: 'oklch(58% 0.20 25)' }}>
            {t(fetchError)}
          </p>
        )}
        <button
          type="button"
          onClick={handleExtract}
          disabled={loading || !url}
          className="font-jakarta self-start"
          style={{ ...authButtonStyle(accentBase(defaultLanguage)), width: 'auto', padding: '12px 28px', marginTop: 4 }}
        >
          {loading ? t('add_extracting') : t('add_extract')}
        </button>
      </div>
    )
  }

  const info = languageInfo(preview.language)

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3.5" style={{ maxWidth: 560 }}>
      <input name="title" defaultValue={preview.title || t('common_untitled')} style={authInputStyle} />
      <input type="hidden" name="content" value={preview.content} />
      <div className="flex flex-col gap-3 sm:flex-row">
        <select name="language" defaultValue={preview.language} style={{ ...authInputStyle, marginBottom: 0 }}>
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
      <p className="text-xs" style={{ color: COLORS.muted }}>
        {t('add_detected')} {info?.flag} {languageName(preview.language, uiLang)} · {preview.wordCount} {t('stat_words')}
      </p>
      <div
        className="max-h-40 overflow-y-auto rounded-lg p-3 text-sm"
        style={{ background: COLORS.mossSoft, color: COLORS.ink }}
      >
        {preview.content.slice(0, 800)}
        {preview.content.length > 800 ? '…' : ''}
      </div>

      {state?.error && (
        <p role="alert" className="text-sm" style={{ color: 'oklch(58% 0.20 25)' }}>
          {t(state.error, state.vars)}
        </p>
      )}

      <div className="flex items-center gap-4">
        <button type="button" onClick={() => setPreview(null)} className="text-sm underline" style={{ color: COLORS.muted }}>
          {t('vocab_cancel')}
        </button>
        <button
          type="submit"
          disabled={pending}
          className="font-jakarta"
          style={{ ...authButtonStyle(accentBase(defaultLanguage)), width: 'auto', padding: '12px 28px', marginTop: 0 }}
        >
          {pending ? t('common_saving') : t('add_save')}
        </button>
      </div>
    </form>
  )
}
