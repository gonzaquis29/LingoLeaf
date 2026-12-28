const CJK = /[\u3400-\u9fff]/

// Oculta la palabra en la frase. Devuelve null si no aparece (para no mostrar la respuesta por error).
export function blank(sentence: string, word: string): string | null {
  if (CJK.test(word)) return sentence.includes(word) ? sentence.split(word).join('____') : null
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]")
  // \b solo entiende letras sin acento ("été" no se ocultaba); se usan límites Unicode.
  const re = new RegExp(`(?<![\\p{L}\\p{M}])${escaped}(?![\\p{L}\\p{M}])`, 'giu')
  const out = sentence.replace(re, '____')
  return out === sentence ? null : out
}

// El significado como pista: sin «← infinitivo:», que casi dice la respuesta, y sin la propia palabra.
export function hint(translation: string, word: string): string {
  const meaning = translation.replace(/←\s*[^:|]+:\s*/g, '')
  return blank(meaning, word) ?? meaning
}
