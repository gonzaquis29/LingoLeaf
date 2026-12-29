'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { exportWords, removeWord, updateTranslation } from '@/app/actions/vocabulary'
import { wordLevel } from '@/lib/srs'
import { downloadCsv, downloadAnki } from '@/lib/export'
import { COLORS } from '@/lib/theme'
import { AddWordModal } from '@/components/Vocabulary/AddWordModal'
import { ListenButton } from '@/components/Audio/ListenButton'
import { Word } from '@/components/Shared/Word'
import { t } from '@/lib/i18n/t'
import type { Language, WordStatus } from '@/types'

export interface VocabRow {
  id: string
  word: string
  translation: string
  context?: string | null
  status: WordStatus
  repetitions: number
  due_date: string
  pinyin?: string
  gender?: string
}

const STATUS_COLOR: Record<WordStatus, string> = { new: COLORS.stateNew, learning: COLORS.stateLearning, known: COLORS.stateKnown }
const STATUS_KEY = { new: 'vocab_status_new', learning: 'vocab_status_learning', known: 'vocab_status_known' } as const

export function VocabList({ words, language, status, searching, empty }: { words: VocabRow[]; language: Language; status?: WordStatus; searching?: boolean; empty?: boolean }) {
  const router = useRouter()
  const [rows, setRows] = useState(words)
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState<{ id: string; value: string } | null>(null)
  const [message, setMessage] = useState('')
  const [pending, start] = useTransition()

  function download(kind: 'csv' | 'anki') {
    start(async () => {
      const all = await exportWords(language, status).catch(() => null)
      if (!all) return setMessage('No se pudo preparar el archivo. Revisa tu conexión e inténtalo otra vez.')
      setMessage('')
      if (kind === 'csv') downloadCsv(all, `vocabulario-${language}.csv`)
      else downloadAnki(all, `LingoLeaf-${language}`)
    })
  }

  function save(row: VocabRow, value: string) {
    setEditing(null)
    if (!value.trim() || value === row.translation) return
    start(async () => {
      const result = await updateTranslation({ word: row.word, language, translation: value }).catch(() => ({ error: true }))
      setMessage(result.error ? 'No se pudo guardar el cambio.' : '')
      if (!result.error) setRows((all) => all.map((r) => (r.id === row.id ? { ...r, translation: value.trim() } : r)))
    })
  }

  function remove(row: VocabRow) {
    start(async () => {
      const result = await removeWord({ word: row.word, language }).catch(() => ({ error: true }))
      setMessage(result.error ? 'No se pudo quitar la palabra.' : `«${row.word}» ya no está en tu repaso.`)
      if (!result.error) setRows((all) => all.filter((r) => r.id !== row.id))
    })
  }

  return (
    <div>
      {!searching && !empty && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap gap-2" aria-label="Filtrar por estado">
            {([undefined, 'new', 'learning', 'known'] as const).map((s) => (
              <Link key={s ?? 'all'} href={s ? `/vocabulary?estado=${s}` : '/vocabulary'} aria-current={status === s ? 'true' : undefined} className="lf-chip lf-pick">{s ? t(STATUS_KEY[s]) : t('vocab_filter_all')}</Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-3 text-sm font-bold">
            <button type="button" className="underline" disabled={pending} onClick={() => download('csv')}>Descargar CSV</button>
            <button type="button" className="underline" disabled={pending} onClick={() => download('anki')}>{t('vocab_export_anki')}</button>
          </div>
        </div>
      )}
      <p role="status" className="text-sm font-semibold">{message}</p>
      {rows.length === 0 ? (
        <div className="lf-panel text-center">
          <h2 className="text-lg font-extrabold">{empty ? t('empty_vocab_title') : t('vocab_empty_filter')}</h2>
          {empty && <p className="mb-4 mt-1 text-sm" style={{ color: 'var(--muted)' }}>{t('empty_vocab_hint')}</p>}
          {empty && <Link href="/course" className="lf-btn">Ir al curso</Link>}
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {rows.map((row) => (
            <li key={row.id} className="lf-panel flex flex-wrap items-start justify-between gap-x-4 gap-y-2 !p-4">
              <div className="min-w-0 flex-1 basis-[240px]">
                <p className="text-lg font-bold" lang={language}><Word word={row.word} gender={row.gender} /> {row.pinyin && <span className="ml-1 text-base font-normal">{row.pinyin}</span>}</p>
                {editing?.id === row.id ? (
                  <form className="mt-1 flex gap-2" onSubmit={(e) => { e.preventDefault(); save(row, editing.value) }}>
                    <input autoFocus value={editing.value} maxLength={500} aria-label={t('bubble_edit')} onChange={(e) => setEditing({ id: row.id, value: e.target.value })} onKeyDown={(e) => e.key === 'Escape' && setEditing(null)} className="lf-option min-w-0 flex-1 px-3 py-2 text-base" />
                    <button type="submit" className="text-sm font-bold underline">{t('vocab_save')}</button>
                  </form>
                ) : (
                  <p className="text-base">{row.translation}</p>
                )}
                {row.context && <p className="mt-1 text-sm" lang={language} style={{ color: 'var(--muted)' }}>{row.context}</p>}
                <p className="mt-2 flex gap-4 text-sm" style={{ color: 'var(--muted)' }}>
                  <button type="button" className="underline" onClick={() => setEditing({ id: row.id, value: row.translation })}>{t('bubble_edit')}</button>
                  <button type="button" className="underline" disabled={pending} onClick={() => remove(row)}>Quitar</button>
                </p>
              </div>
              <div className="flex flex-col items-end gap-1.5 text-right">
                <ListenButton word={row.word} language={language} />
                <span className="flex items-center gap-1.5 text-xs font-semibold">
                  <span className="h-2 w-2 rounded-full" style={{ background: STATUS_COLOR[row.status] }} aria-hidden="true" />
                  {t(STATUS_KEY[row.status])}{row.status === 'learning' && ` · ${t('vocab_level_short')} ${wordLevel(row.repetitions)}/4`}
                </span>
                <span className="text-xs" style={{ color: 'var(--muted)' }} suppressHydrationWarning>{t('vocab_due')} {new Date(row.due_date).toLocaleDateString('es', { day: 'numeric', month: 'short' })}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
      {!searching && <button type="button" className="lf-btn lf-btn-soft mt-5" onClick={() => setAdding(true)}>+ {t('vocab_add_word')}</button>}
      {adding && <AddWordModal language={language} onClose={() => setAdding(false)} onSaved={() => { setAdding(false); router.refresh() }} />}
    </div>
  )
}
