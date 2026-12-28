// CC-CEDICT escribe el pinyin con el tono como número ("zhong1 guo2"). Aquí se pasa a marcas (zhōng guó).
const MARKS: Record<string, string> = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' }

function syllable(raw: string): string {
  const s = raw.replace(/u:/g, 'ü').replace(/U:/g, 'Ü')
  const m = s.match(/^(.*?)([1-5])$/)
  if (!m) return s
  const [, base, tone] = m
  if (tone === '5') return base
  const lower = base.toLowerCase()
  // Regla estándar: a o e llevan la marca; en "iu"/"ui" la lleva la segunda vocal.
  let at = lower.search(/[ae]/)
  if (at < 0) at = lower.indexOf('ou')
  if (at < 0) at = Math.max(...['i', 'o', 'u', 'ü'].map((v) => lower.lastIndexOf(v)))
  if (at < 0) return base
  const marked = MARKS[lower[at]][Number(tone) - 1]
  return base.slice(0, at) + (base[at] === lower[at] ? marked : marked.toUpperCase()) + base.slice(at + 1)
}

export function toneMarks(numbered: string): string {
  return numbered.split(' ').map(syllable).join(' ')
}

// Para comparar lo que escribe el usuario: sin tonos, sin espacios, ü = v = u.
export function plainPinyin(text: string): string {
  return text
    .toLowerCase()
    .replace(/u:/g, 'u')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/v/g, 'u')
    .replace(/[^a-z]/g, '')
}
