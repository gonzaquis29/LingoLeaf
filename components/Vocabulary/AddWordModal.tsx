'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { enqueue } from '@/lib/outbox'
import { t } from '@/lib/i18n/t'
import type { Language } from '@/types'

// Una palabra suelta, que no viene de un texto. <dialog> trae foco atrapado y cierre con Escape.
export function AddWordModal({ language, onClose, onSaved }: { language: Language; onClose: () => void; onSaved: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [pending, setPending] = useState(false)
  useEffect(() => ref.current?.showModal(), [])

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    if (!get('word') || !get('meaning')) return
    setPending(true)
    await enqueue({ type: 'words', language, words: [{ word: get('word'), meaning: get('meaning'), context: get('context') || undefined }] })
    onSaved()
  }

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="add-word" className="m-auto w-[380px] max-w-[calc(100vw-32px)] rounded-[22px] p-6 backdrop:bg-black/40">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <h2 id="add-word" className="text-xl font-extrabold">{t('vocab_add_word')}</h2>
        {([['word', t('vocab_word'), 100], ['meaning', t('vocab_translation'), 500], ['context', t('vocab_context'), 300]] as const).map(([name, label, max]) => (
          <label key={name} className="text-sm font-bold">
            {label}
            <input name={name} maxLength={max} required={name !== 'context'} autoComplete="off" className="lf-option mt-1 w-full px-4 py-3 text-base font-normal" />
          </label>
        ))}
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="lf-btn lf-btn-soft">{t('vocab_cancel')}</button>
          <button type="submit" disabled={pending} className="lf-btn">{pending ? t('common_saving') : t('vocab_save')}</button>
        </div>
      </form>
    </dialog>
  )
}
