// MyMemory devuelve varias coincidencias por palabra y la "mejor" suele ser ruido en pares que no
// incluyen español o inglés (fr→zh daba "AbioCor 预期 寿命" para "maison", fr→de devolvía la misma
// palabra sin traducir). En vez de confiar en la primera, se descartan los candidatos que no
// parecen la traducción de UNA palabra y se elige el de mayor calidad.
export interface MyMemoryMatch {
  translation?: string
  quality?: string | number
}

export interface MyMemoryResponse {
  responseStatus?: number | string
  responseData?: { translatedText?: string }
  matches?: MyMemoryMatch[]
}

// Puntuación que el servicio a veces arrastra de frases enteras ("Famille...).", "Beaucoup.").
const EDGE_PUNCT = /^[\s.,;:!?¡¿()[\]"'«»“”‘’…—–-]+|[\s.,;:!?¡¿()[\]"'«»“”‘’…—–-]+$/g

const LATIN = /[A-Za-z]/
const CJK = /[㐀-鿿]/

// Quita puntuación de los bordes y, si la palabra original empezaba en minúscula, devuelve la
// traducción también en minúscula (MyMemory capitaliza como si fuera una oración). El alemán
// capitaliza todos los sustantivos, así que ahí se respeta lo que venga.
function tidy(text: string, word: string, targetLang: string): string {
  const clean = text.replace(EDGE_PUNCT, '')
  const sourceIsLower = word.trim().charAt(0) === word.trim().charAt(0).toLowerCase()
  const looksCapitalized = /^\p{Lu}\p{Ll}+$/u.test(clean)
  return targetLang !== 'de' && sourceIsLower && looksCapitalized ? clean.charAt(0).toLowerCase() + clean.slice(1) : clean
}

export function pickTranslation(data: MyMemoryResponse, word: string, targetLang: string): string {
  const fallback = tidy(data.responseData?.translatedText ?? '', word, targetLang)
  const source = word.trim().toLowerCase()
  const toChinese = targetLang === 'zh'

  const candidates = (data.matches ?? [])
    .map((m) => ({ text: tidy(m.translation ?? '', word, targetLang), quality: Number(m.quality) || 0 }))
    .filter(({ text }) => {
      if (!text) return false
      const lower = text.toLowerCase()
      // Una frase que contiene la palabra original más otras ("CONCEPTS GAUDÍ") es ruido.
      if (lower !== source && lower.includes(source)) return false
      if (toChinese) return CJK.test(text) && !LATIN.test(text) // mezcla de alfabetos = ruido
      return text.split(/\s+/).length <= 3 // una palabra no se traduce en una frase larga
    })
    // Lo idéntico a la palabra original (sin traducir) va al final: solo gana si no hay otra
    // opción, que es lo correcto para nombres propios y préstamos ("Gaudí", "hotel").
    .sort((a, b) => Number(a.text.toLowerCase() === source) - Number(b.text.toLowerCase() === source) || b.quality - a.quality)

  return candidates[0]?.text ?? fallback
}
