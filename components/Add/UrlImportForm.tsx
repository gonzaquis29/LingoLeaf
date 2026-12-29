'use client'

import { useState } from 'react'
import { addText } from '@/app/actions/texts'
import { useFormActionState } from '@/lib/useFormActionState'
import { t } from '@/lib/i18n/t'
import { Field, FormError } from '@/components/Shared/Field'
import { TextOptions } from '@/components/Add/TextOptions'
import type { ErrorKey } from '@/lib/i18n/dict'
import type { Language } from '@/types'

interface Preview {
  title: string
  content: string
  language: Language
  wordCount: number
}

export function UrlImportForm({ defaultLanguage }: { defaultLanguage: Language }) {
  const [url, setUrl] = useState('')
  const [preview, setPreview] = useState<Preview | null>(null)
  const [failed, setFailed] = useState<ErrorKey | null>(null)
  const [loading, setLoading] = useState(false)
  const [state, onSubmit, pending] = useFormActionState(addText)

  async function extract() {
    setLoading(true)
    setFailed(null)
    try {
      const res = await fetch('/api/extract-url', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) })
      const data = await res.json()
      if (res.ok) setPreview(data)
      else setFailed((data.error as ErrorKey) || 'err_url_extract')
    } catch {
      setFailed('err_url_unreachable')
    }
    setLoading(false)
  }

  if (!preview)
    return (
      <form className="flex max-w-[640px] flex-col gap-4" onSubmit={(e) => { e.preventDefault(); void extract() }}>
        <Field label="Dirección de la página" type="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder={t('add_url_ph')} />
        <FormError>{failed && t(failed)}</FormError>
        <button type="submit" disabled={loading} className="lf-btn self-start">{loading ? t('add_extracting') : t('add_extract')}</button>
      </form>
    )

  return (
    <form onSubmit={onSubmit} className="flex max-w-[640px] flex-col gap-4">
      <Field name="title" label={t('add_title_ph')} required maxLength={200} defaultValue={preview.title || t('common_untitled')} />
      <input type="hidden" name="content" value={preview.content} />
      <TextOptions language={preview.language} />
      <p className="text-sm" style={{ color: 'var(--muted)' }}>{preview.wordCount} {t('stat_words')}</p>
      <div className="max-h-48 overflow-y-auto rounded-2xl p-4 text-sm" tabIndex={0} style={{ background: 'var(--accent-soft)' }}>{preview.content.slice(0, 800)}{preview.content.length > 800 && '…'}</div>
      <FormError>{state?.error && t(state.error, state.vars)}</FormError>
      <div className="flex gap-3">
        <button type="button" onClick={() => setPreview(null)} className="lf-btn lf-btn-soft">{t('vocab_cancel')}</button>
        <button type="submit" disabled={pending} className="lf-btn">{pending ? t('common_saving') : t('add_save')}</button>
      </div>
    </form>
  )
}
