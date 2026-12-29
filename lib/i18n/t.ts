import { dict, type DictKey } from '@/lib/i18n/dict'

export type TVars = Record<string, string | number>

// Reemplaza {nombre} por su valor: t('quiz_progress', { n: 2, total: 5 }).
export function t(key: DictKey, vars?: TVars): string {
  const text: string = dict[key]
  return vars ? text.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match)) : text
}

// Texto con cantidad ("3 textos" / "1 texto"): usa `${key}_one` cuando n es 1.
export const tn = (key: string, n: number) => `${n} ${t((n === 1 ? `${key}_one` : key) as DictKey)}`
