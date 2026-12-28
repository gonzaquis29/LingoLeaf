import { textPhoto } from '@/lib/photos'
import type { Language } from '@/types'

export function TextCoverArt({ language, coverUrl, title }: { textId: string; language: Language; coverUrl?: string | null; title: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- portadas propias o subidas por usuarios
  return <img src={coverUrl || textPhoto(title, language)} alt="" loading="lazy" className="h-full w-full object-cover" />
}
