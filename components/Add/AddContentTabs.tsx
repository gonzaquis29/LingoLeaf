'use client'

import { useState } from 'react'
import { PasteTextForm } from '@/components/Add/PasteTextForm'
import { UrlImportForm } from '@/components/Add/UrlImportForm'
import { t } from '@/lib/i18n/t'
import type { Language } from '@/types'

export function AddContentTabs({ activeLang }: { activeLang: Language }) {
  const [tab, setTab] = useState<'paste' | 'url'>('paste')
  return (
    <div>
      <div className="mb-6 grid gap-3 sm:grid-cols-2" role="group" aria-label="De dónde viene el texto">
        {([['paste', t('add_tab_paste'), t('add_desc_paste')], ['url', t('add_tab_url'), t('add_desc_url')]] as const).map(([id, name, detail]) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)} className="lf-panel text-left" style={tab === id ? { borderColor: 'var(--accent)', background: 'var(--accent-soft)' } : undefined}>
            <b className="block text-lg">{name}</b>
            <span className="text-sm" style={{ color: 'var(--muted)' }}>{detail}</span>
          </button>
        ))}
      </div>
      {tab === 'paste' ? <PasteTextForm defaultLanguage={activeLang} /> : <UrlImportForm defaultLanguage={activeLang} />}
    </div>
  )
}
