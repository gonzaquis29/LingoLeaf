import type { Language } from '@/types'
import type { UiLang } from '@/lib/i18n/dict'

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

export function languageInfo(code: Language) {
  return LANGUAGES.find((l) => l.code === code)
}

// Nombre de un idioma escrito en `inLang` ("fr" en español → "Francés", en inglés → "French",
// en chino → "法语"). Para el nombre en su propio idioma ("Français") pasar el mismo código.
export function languageName(code: Language, inLang: UiLang): string {
  const name = new Intl.DisplayNames([inLang], { type: 'language' }).of(code) ?? code
  return name.charAt(0).toLocaleUpperCase(inLang) + name.slice(1)
}
