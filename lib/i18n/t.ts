import { dict, type DictKey, type UiLang } from '@/lib/i18n/dict'
import type { Language } from '@/types'

export const UI_LANGS: readonly UiLang[] = ['es', 'en', 'fr', 'de', 'zh']

// La interfaz sigue al idioma nativo del usuario. Si por alguna razón no hay (perfil sin
// completar), español — el idioma en que está pensado el producto.
export function uiLangFromNative(native?: Language | null): UiLang {
  return native && UI_LANGS.includes(native) ? native : 'es'
}

// Antes de iniciar sesión no hay perfil: se elige el primer idioma soportado que el navegador
// declare en Accept-Language ("fr-CA,fr;q=0.9,en;q=0.8" → fr).
export function uiLangFromAcceptLanguage(header?: string | null): UiLang {
  if (!header) return 'es'
  const wanted = header
    .split(',')
    .map((part) => part.trim().split(';')[0].toLowerCase().split('-')[0])
    .filter(Boolean)
  const found = wanted.find((code) => (UI_LANGS as readonly string[]).includes(code))
  return (found as UiLang | undefined) ?? 'es'
}

export type TVars = Record<string, string | number>

// Reemplaza {nombre} por su valor: t('quiz_progress', lang, { n: 2, total: 5 }).
export function t(key: DictKey, lang: UiLang, vars?: TVars): string {
  const text: string = dict[key][lang]
  if (!vars) return text
  return text.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match))
}

// Texto con cantidad ("3 textos" / "1 texto"): usa `${key}_one` cuando n es 1.
// En chino la unidad va pegada al número, sin espacio.
export function tn(key: string, n: number, lang: UiLang): string {
  const k = (n === 1 ? `${key}_one` : key) as DictKey
  return `${n}${lang === 'zh' ? '' : ' '}${t(k, lang)}`
}
