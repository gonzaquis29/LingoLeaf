'use client'

import { useSyncExternalStore, useState } from 'react'
import { useT } from '@/components/i18n/I18nProvider'
import { youtubeId } from '@/lib/youtubeId'
import { COLORS, accentBase } from '@/lib/theme'
import type { Video } from '@/lib/videos'
import type { Language } from '@/types'

// Los enlaces que pega el usuario se guardan en este navegador (no hace falta tocar la base).
const listeners = new Set<() => void>()
const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => void listeners.delete(cb)
}

export function VideoBoard({ language, channels }: { language: Language; channels: { name: string; videos: Video[] }[] }) {
  const t = useT()
  const key = `lf-videos-${language}`
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(key) ?? '[]', () => '[]')
  const mine: string[] = JSON.parse(raw)
  const [link, setLink] = useState('')
  const [invalid, setInvalid] = useState(false)
  const [playing, setPlaying] = useState<string | null>(null)
  const accent = accentBase(language)

  function save(ids: string[]) {
    localStorage.setItem(key, JSON.stringify(ids))
    listeners.forEach((cb) => cb())
  }

  const card = (id: string, title: string, onRemove?: () => void) => (
    <li key={id}>
      <button type="button" onClick={() => setPlaying(id)} className="block w-full text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" className="aspect-video w-full rounded-2xl object-cover" />
        <span className="mt-1 line-clamp-2 block text-sm font-semibold">{title}</span>
      </button>
      {onRemove && (
        <button type="button" onClick={onRemove} className="text-xs underline" style={{ color: COLORS.muted }}>
          {t('videos_remove')}
        </button>
      )}
    </li>
  )

  return (
    <div>
      {playing && (
        <iframe
          key={playing}
          className="mb-6 aspect-video w-full rounded-2xl"
          src={`https://www.youtube-nocookie.com/embed/${playing}?autoplay=1&cc_load_policy=1&cc_lang_pref=${language}`}
          title="YouTube"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
      )}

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
          className="min-w-0 flex-1 rounded-full px-4 py-2.5"
          style={{ border: '1px solid rgba(20,24,28,0.2)' }}
        />
        <button type="submit" className="rounded-full px-5 py-2.5 text-sm font-bold text-white" style={{ background: accent }}>
          {t('videos_add')}
        </button>
      </form>
      {invalid && (
        <p role="alert" className="-mt-6 mb-6 text-sm" style={{ color: COLORS.stateNew }}>
          {t('videos_invalid')}
        </p>
      )}

      {mine.length > 0 && (
        <section className="mb-8">
          <h2 className="font-jakarta mb-3 font-bold">{t('videos_mine')}</h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">{mine.map((id) => card(id, id, () => save(mine.filter((x) => x !== id))))}</ul>
        </section>
      )}

      {channels.length > 0 && <h2 className="font-jakarta mb-3 text-lg font-extrabold">{t('videos_latest')}</h2>}
      {channels.map((channel) => (
        <section key={channel.name} className="mb-8">
          <h3 className="mb-3 font-semibold">{channel.name}</h3>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">{channel.videos.map((v) => card(v.id, v.title))}</ul>
        </section>
      ))}
    </div>
  )
}
