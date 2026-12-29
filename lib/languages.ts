import type { Language } from '@/types'

// Fuente única de verdad para el código + bandera por idioma — reutilizada en Onboarding,
// el selector de idioma activo (US1.7) y cualquier lugar que liste idiomas. El nombre NO vive acá:
// depende del idioma de la interfaz, así que se obtiene con languageName().
export const LANGUAGES: { code: Language; flag: string }[] = [
  { code: 'fr', flag: '🇫🇷' },
  { code: 'de', flag: '🇩🇪' },
  { code: 'en', flag: '🇬🇧' },
  { code: 'es', flag: '🇪🇸' },
  { code: 'zh', flag: '🇨🇳' },
]

// Los que tienen curso completo. Alemán y español siguen visibles solo para quien ya los eligió.
export const OFFERED: Language[] = ['fr', 'zh', 'en']

const HSK: Record<string, string> = { A1: 'HSK 1', A2: 'HSK 2', B1: 'HSK 3', B2: 'HSK 4', C1: 'HSK 5' }
// El nivel se llama igual en el curso y en las lecturas: HSK en chino, A1-C1 en el resto.
export const levelLabel = (level: string, language: string) => (language === 'zh' ? (HSK[level] ?? level.replace(/^HSK(\d)/, 'HSK $1')) : level)
const ORDER = ['A1', 'HSK1', 'A2', 'HSK2', 'B1', 'HSK3', 'B2', 'B2-C1', 'C1', 'C2']
export const levelRank = (level: string) => ORDER.indexOf(level)
// Dificultad comparable entre curso y lecturas (A1 = HSK1 = 1 …).
export const levelStep = (level: string) => ({ A1: 1, HSK1: 1, A2: 2, HSK2: 2, B1: 3, HSK3: 3, B2: 4, C1: 5, C2: 6 })[level] ?? 1

export function languageInfo(code: Language) {
  return LANGUAGES.find((l) => l.code === code)
}

// Nombre de un idioma escrito en `inLang` ("fr" en español → "Francés", en inglés → "French",
// en chino → "法语"). Para el nombre en su propio idioma ("Français") pasar el mismo código.
export function languageName(code: Language, inLang: Language = 'es'): string {
  const name = new Intl.DisplayNames([inLang], { type: 'language' }).of(code) ?? code
  return name.charAt(0).toLocaleUpperCase(inLang) + name.slice(1)
}
