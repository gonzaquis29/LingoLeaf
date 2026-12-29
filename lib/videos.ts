import type { Language } from '@/types'

// Canales gratuitos, leídos por el feed público de YouTube (sin clave ni cuota).
const CHANNELS: Partial<Record<Language, { id: string; name: string }[]>> = {
  fr: [
    { id: 'UCoUWq2QawqdC3-nRXKk-JUw', name: 'Easy French' },
    { id: 'UCI4xp8qHD1MDErkqxb1dPbA', name: 'innerFrench' },
    { id: 'UCQpM25U6iqaRSO-SZxd5oDw', name: 'Français Authentique' },
  ],
  zh: [
    { id: 'UCw837dYLZNGdhk5G5zjySIg', name: 'Easy Mandarin' },
    { id: 'UCsl1lX__xQ2IGf8c9r6xH8A', name: 'Comprehensible Chinese' },
    { id: 'UC2fAiRQHRQT9aj9P_ijYeow', name: 'Mandarin Corner' },
  ],
}

export interface Video {
  id: string
  title: string
}

const decode = (s: string) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

export async function channelVideos(language: Language): Promise<{ name: string; videos: Video[] }[]> {
  const channels = await Promise.all(
    (CHANNELS[language] ?? []).map(async ({ id, name }) => {
      try {
        const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, {
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(4000),
        })
        if (!res.ok) return { name, videos: [] }
        const videos = [...(await res.text()).matchAll(/<entry>[\s\S]*?<yt:videoId>([\w-]{11})<\/yt:videoId>[\s\S]*?<title>([^<]*)<\/title>/g)]
          .slice(0, 6)
          .map((m) => ({ id: m[1], title: decode(m[2]) }))
        return { name, videos }
      } catch {
        return { name, videos: [] }
      }
    })
  )
  return channels.filter((c) => c.videos.length)
}
