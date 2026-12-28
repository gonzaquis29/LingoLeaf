// Fotos de Pexels (licencia de uso libre). Se guardan en public/photos para no depender de su servidor.
import { shuffledOrder } from '@/lib/shuffle'
import type { Language } from '@/types'

const src = (id: number) => `/photos/${id}.jpg`
export const photoPage = (id: number) => `https://www.pexels.com/photo/${id}/`

const POOL: Partial<Record<Language, number[]>> & { fr: number[] } = {
  fr: [10427698, 3215519, 37758971, 4262174, 32761789, 29286450, 30811019, 5773238, 38205220, 13290852, 12884339, 32615777, 2464452, 27177745, 28600864, 36765309, 7156294, 5591173, 12788471, 27862056],
  zh: [27109033, 16677234, 39405352, 35580921, 4567143, 37411382],
  en: [20638655, 34309855, 39160138, 12593610, 7156294, 27177745, 36765309],
}

export const PHOTO_IDS = [...new Set(Object.values(POOL).flat())]

const pool = (language: Language) => POOL[language] ?? POOL.fr

// Lecciones de francés A1: cada foto va con su tema.
const UNIT: Record<string, number> = {
  'fr-0': 10427698, 'fr-1': 3215519, 'fr-2': 37758971, 'fr-3': 4262174, 'fr-4': 32761789, 'fr-5': 29286450,
  'fr-6': 12788471, 'fr-7': 38205220, 'fr-8': 27862056, 'fr-9': 32615777, 'fr-10': 2464452, 'fr-11': 36765309,
}

export function unitPhoto(id: string, language: Language): string {
  const list = pool(language)
  const n = Number(id.split('-').pop()) || 0
  return src(UNIT[id] ?? list[n % list.length])
}

// Las lecturas del catálogo tienen foto propia, para distinguirlas de un vistazo.
const TEXT: Record<string, number> = {
  'Le marché du samedi': 32615777,
  'La journée de Léa': 27177745,
  'Mon petit appartement': 12788471,
  'Le nouveau voisin': 36765309,
  'Un week-end à la mer': 2464452,
  'Au restaurant': 32761789,
  'Apprendre à ralentir': 30811019,
  'La bibliothèque des objets': 37758971,
  'Le petit Chaperon rouge': 38205220,
  'La Cigale et la Fourmi': 29286450,
  'Le Corbeau et le Renard': 5773238,
  'Faut-il apprendre plusieurs langues étrangères ?': 13290852,
  '在商店': 16677234,
  '我的房间': 37411382,
  '我的一天': 27109033,
  '第一次骑自行车': 4567143,
  '我的家庭 — Mi familia': 4262174,
  '周末去爬山': 35580921,
  '学做饺子': 5591173,
  '一个人旅行': 12788471,
  '手机应该怎么用？': 7156294,
  '慢慢来的咖啡馆': 39405352,
  '一件小事': 27177745,
  'A Day at the Park': 27177745,
  'Booking a Hotel Room': 3215519,
  'Should Schools Teach Coding?': 12593610,
  'How Coffee Reaches Your Cup': 36765309,
}

export function textPhoto(title: string, language: Language): string {
  if (TEXT[title]) return src(TEXT[title])
  const list = pool(language)
  return src(list[shuffledOrder(title, list.length)[0]])
}

export const HERO: Partial<Record<Language, string>> & { fr: string } = { fr: src(12884339), zh: src(27109033), en: src(34309855) }
export const REVIEW_PHOTO: Partial<Record<Language, string>> & { fr: string } = { fr: src(38205220), zh: src(39405352), en: src(20638655) }
export const END_PHOTO: Partial<Record<Language, string>> & { fr: string } = { fr: src(30811019), zh: src(35580921), en: src(39160138) }
