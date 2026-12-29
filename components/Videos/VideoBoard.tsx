'use client'

import { useSyncExternalStore, useState } from 'react'
import { t } from '@/lib/i18n/t'
import { youtubeId } from '@/lib/youtubeId'
import type { Video } from '@/lib/videos'
import type { Language } from '@/types'

// Los enlaces que pega el usuario se guardan en este navegador (no hace falta tocar la base).
const listeners = new Set<() => void>()
const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => void listeners.delete(cb)
}

export function VideoBoard({ language, channels }: { language: Language; channels: { name: string; videos: Video[] }[] }) {
  const key = `lf-videos-${language}`
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(key) ?? '[]', () => '[]')
  const mine: string[] = JSON.parse(raw)
  const [link, setLink] = useState('')
  const [invalid, setInvalid] = useState(false)
  const [playing, setPlaying] = useState<string | null>(null)

  function save(ids: string[]) {
    localStorage.setItem(key, JSON.stringify(ids))
    listeners.forEach((cb) => cb())
  }

  const card = (id: string, title: string, onRemove?: () => void) => (
    <li key={id}>
      <button type="button" onClick={() => setPlaying(id)} className="block w-full text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" onError={(e) => (e.currentTarget.style.visibility = 'hidden')} className="aspect-video w-full rounded-2xl object-cover" style={{ background: 'var(--accent-soft)' }} />
        <span className="mt-1 line-clamp-2 block text-sm font-semibold">{title}</span>
      </button>
      {onRemove && (
        <button type="button" onClick={onRemove} className="text-xs underline" style={{ color: 'var(--muted)' }}>
          {t('videos_remove')}
        </button>
      )}
    </li>
  )

  return (
    <div>
      {playing && (
        <div className="mb-6">
          <iframe
            key={playing}
            className="aspect-video w-full rounded-2xl lg:max-h-[70vh]"
            style={{ background: 'var(--accent-soft)' }}
            src={`https://www.youtube-nocookie.com/embed/${playing}?autoplay=1&cc_load_policy=1&cc_lang_pref=${language}`}
            title="Video de YouTube"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
          <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
            Algunos videos no permiten verse fuera de YouTube. Si no carga, <a className="font-bold underline" href={`https://www.youtube.com/watch?v=${playing}`} target="_blank" rel="noreferrer">ábrelo en YouTube</a>.
          </p>
        </div>
      )}
      {channels.length === 0 && <p role="status" className="lf-panel mb-6">No se pudo traer la lista de videos en este momento. Puedes pegar el enlace de un video o volver más tarde.</p>}

      <form
        className="mb-8 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          const id = youtubeId(link)
          setInvalid(!id)
          if (!id) return
          save([id, ...mine.filter((x) => x !== id)])
          setPlaying(id)
          setLink('')
        }}
      >
        <input
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder={t('videos_paste_ph')}
          aria-label={t('videos_paste_ph')}
          className="lf-option min-w-0 flex-1 px-4 py-3"
        />
        <button type="submit" className="lf-btn">
          {t('videos_add')}
        </button>
      </form>
      {invalid && (
        <p role="alert" className="-mt-6 mb-6 text-sm" style={{ color: 'var(--danger)' }}>
          {t('videos_invalid')}
        </p>
      )}

      {mine.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 font-bold">{t('videos_mine')}</h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">{mine.map((id) => card(id, 'Video que guardaste', () => save(mine.filter((x) => x !== id))))}</ul>
        </section>
      )}

      {channels.length > 0 && <h2 className="mb-3 text-lg font-extrabold">{t('videos_latest')}</h2>}
      {channels.map((channel) => (
        <section key={channel.name} className="mb-8">
          <h3 className="mb-3 font-semibold">{channel.name}</h3>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">{channel.videos.map((v) => card(v.id, v.title))}</ul>
        </section>
      ))}
    </div>
  )
}
