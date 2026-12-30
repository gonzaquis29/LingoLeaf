// Fotos de Pexels (licencia de uso libre). Los originales están en content/photos y
// `node scripts/build-photos.mjs` hace las versiones livianas de public/photos.
import { shuffledOrder } from '@/lib/shuffle'
import type { Language } from '@/types'

const src = (id: number) => `/photos/${id}.jpg`
export const photoPage = (id: number) => `https://www.pexels.com/photo/${id}/`

// Para lo que no tiene foto propia, como los textos que agrega cada persona.
const POOL: Partial<Record<Language, number[]>> & { fr: number[] } = {
  fr: [10427698, 27862056, 28600864, 30811019, 2464452, 5773238, 12884339, 13290852],
  zh: [35580921, 39405352, 15915265, 39444068, 29714906],
  en: [20638655, 34309855, 12593610, 29817285, 39160138],
}
const pool = (language: Language) => POOL[language] ?? POOL.fr

const UNIT: Record<string, number> = {
  'fr-0': 10427698, 'fr-1': 3215519, 'fr-2': 7156294, 'fr-19': 36765309, 'fr-3': 5591173, 'fr-4': 30811019, 'fr-5': 29286450, 'fr-6': 12788471,
  'fr-7': 28600864, 'fr-8': 27862056, 'fr-20': 13290852, 'fr-9': 32761789, 'fr-21': 7579831, 'fr-10': 2464452, 'fr-22': 38205220, 'fr-11': 27177745,
  'fr-23': 32615777, 'fr-12': 12884339, 'fr-25': 7792836, 'fr-27': 6457517, 'fr-28': 5773238, 'fr-13': 4262174, 'fr-24': 32707618, 'fr-26': 5908032,
  'fr-14': 37758971, 'fr-29': 31543031, 'fr-30': 21009067, 'fr-15': 32765560, 'fr-31': 8344699, 'fr-16': 8199762, 'fr-32': 4397200, 'fr-33': 9986228,
  'fr-35': 7156294, 'fr-36': 5591173, 'fr-37': 27862056, 'fr-38': 4397200, 'fr-39': 29860778,
  'fr-34': 18727426, 'fr-17': 9572464, 'fr-18': 5324856,
  'zh-0': 8627038, 'zh-1': 32245549, 'zh-2': 5697672, 'zh-3': 9016525, 'zh-4': 7363743, 'zh-5': 27109033, 'zh-6': 37411382, 'zh-7': 15915265,
  'zh-8': 30521657, 'zh-9': 7644007, 'zh-10': 27815848, 'zh-15': 29648902, 'zh-16': 28114261, 'zh-11': 34464167, 'zh-12': 12708049, 'zh-17': 6391532,
  'zh-18': 35580921, 'zh-13': 38601993, 'zh-19': 39405352, 'zh-20': 4567143, 'zh-14': 39444068, 'zh-21': 16677234,
  'en-0': 20638655, 'en-1': 7156294, 'en-2': 34309855, 'en-3': 9463991, 'en-4': 39160138, 'en-5': 12708049, 'en-6': 12593610, 'en-7': 29817285,
  'en-8': 34686143, 'en-9': 39192383, 'en-10': 18111196, 'en-11': 16118850, 'en-12': 7792836, 'en-13': 8344699, 'en-14': 9572464, 'en-15': 4397200,
  'en-16': 8199762, 'en-17': 6457517, 'en-18': 5324856,
}

export function unitPhoto(id: string, language: Language): string {
  const list = pool(language)
  return src(UNIT[id] ?? list[(Number(id.split('-').pop()) || 0) % list.length])
}

// Cada lectura del catálogo tiene su foto, para distinguirlas de un vistazo.
const TEXT: Record<string, number> = {
  'Une matinée au marché': 10427698,
  'La clé perdue': 16262621,
  'Le marché du samedi': 32615777,
  'Le chat du boulanger': 29860778,
  'Mon petit appartement': 12788471,
  'La journée de Léa': 27177745,
  'Le jardin de la gare': 7658795,
  'Un week-end à la mer': 2464452,
  'Le nouveau voisin': 36765309,
  'Le vélo bleu': 12545053,
  'Trois jours sans téléphone': 12916211,
  'Apprendre à ralentir': 30811019,
  'Au restaurant': 13290852,
  'La bibliothèque des objets': 9572464,
  'Le Corbeau et le Renard': 5773238,
  'La Cigale et la Fourmi': 38522523,
  'Le petit Chaperon rouge': 38205220,
  'Faut-il apprendre plusieurs langues étrangères ?': 4397200,
  '我的一天': 27109033,
  '下雨天': 27815848,
  '我的房间': 37411382,
  '小狗去哪儿了': 4567143,
  '在商店': 29714906,
  '在水果店': 30521657,
  '第一次骑自行车': 16677234,
  '学做饺子': 3603450,
  '爷爷学用手机': 35356186,
  '最好吃的面条': 9016525,
  '我的家庭 — Mi familia': 7363743,
  '周末去爬山': 35580921,
  '一个人旅行': 15915265,
  '手机应该怎么用？': 6738020,
  '慢慢来的咖啡馆': 39405352,
  '一件小事': 28114261,
  'A Day at the Park': 34309855,
  'Booking a Hotel Room': 3215519,
  'Should Schools Teach Coding?': 5324856,
  'How Coffee Reaches Your Cup': 7156294,
}

export function textPhoto(title: string, language: Language): string {
  if (TEXT[title]) return src(TEXT[title])
  const list = pool(language)
  return src(list[shuffledOrder(title, list.length)[0]])
}

type ByLanguage = Partial<Record<Language, string>> & { fr: string }
export const HERO: ByLanguage = { fr: src(12884339), zh: src(27109033), en: src(34309855) }
export const REVIEW_PHOTO: ByLanguage = { fr: src(38205220), zh: src(39405352), en: src(20638655) }
export const END_PHOTO: ByLanguage = { fr: src(30811019), zh: src(35580921), en: src(39160138) }

export const PHOTO_IDS = [...new Set([...Object.values(POOL).flat(), ...Object.values(UNIT), ...Object.values(TEXT)])].sort((a, b) => a - b)
