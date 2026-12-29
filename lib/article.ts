// «h» aspirada: no lleva apóstrofo (le haricot, la honte).
const ASPIRATED = /^(haricot|héros|hasard|haut|hibou|honte|huit|handicap|hockey|hanche|hache|hall|hamster|hangar|haine|hausse|homard|housse)/i

export interface Article {
  text: string
  /** Solo hace falta cuando el artículo no lo dice (l'eau, les vacances). */
  mark?: string
  tone: 'm' | 'f' | 'x'
}

export function frenchArticle(word: string, gender?: string): Article | undefined {
  if (!gender) return undefined
  const elided = /^[aeiouhyàâäéèêëîïôöùûüœæ]/i.test(word) && !ASPIRATED.test(word)
  if (gender === 'pl') return { text: 'les ', tone: 'x' }
  if (gender === 'mf') return { text: elided ? "l'" : 'le/la ', mark: elided ? 'm./f.' : undefined, tone: 'x' }
  return { text: elided ? "l'" : gender === 'm' ? 'le ' : 'la ', mark: elided ? `${gender}.` : undefined, tone: gender as 'm' | 'f' }
}
export const withArticle = (word: string, gender?: string) => `${frenchArticle(word, gender)?.text ?? ''}${word}`
