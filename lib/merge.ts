// Une el progreso guardado en dos aparatos. Regla por clave: listas se juntan, avances toman el mayor,
// y en lo demás gana lo más reciente. Se prueba en tests/logica.test.mjs.
interface Stamped {
  value: string
  at: number
}

const parse = <T>(raw: string, fallback: T): T => {
  try {
    return (JSON.parse(raw) as T) ?? fallback
  } catch {
    return fallback
  }
}

// Lecciones terminadas: "fr-1" (formato antiguo), "fr-1@fecha" o "-fr-1@fecha" si se desmarcó.
export function parseDone(raw: string): Map<string, { done: boolean; at: number }> {
  const out = new Map<string, { done: boolean; at: number }>()
  for (const item of raw.split(',').filter(Boolean)) {
    const [name, at] = item.split('@')
    const done = !name.startsWith('-')
    const id = name.replace(/^-/, '')
    const entry = { done, at: Number(at) || 0 }
    const old = out.get(id)
    if (!old || entry.at >= old.at) out.set(id, entry)
  }
  return out
}
export const formatDone = (map: ReturnType<typeof parseDone>) => [...map].map(([id, { done, at }]) => `${done ? '' : '-'}${id}${at ? `@${at}` : ''}`).join(',')
export const doneIds = (raw: string) => [...parseDone(raw)].filter(([, x]) => x.done).map(([id]) => id)

export function mergeProgress(key: string, a: Stamped, b: Stamped): string {
  if (a.value === b.value || !b.value) return a.value
  if (!a.value) return b.value
  const newest = a.at >= b.at ? a.value : b.value

  if (key === 'lf-course-done') {
    const out = parseDone(a.value)
    for (const [id, entry] of parseDone(b.value)) {
      const old = out.get(id)
      if (!old || entry.at > old.at || (entry.at === old.at && entry.done)) out.set(id, entry)
    }
    return formatDone(out)
  }
  if (key === 'lf-mistakes') {
    const out = new Map<string, { key: string; at?: number }>()
    for (const item of [...parse<{ key: string; at?: number }[]>(a.value, []), ...parse<{ key: string; at?: number }[]>(b.value, [])]) {
      const old = out.get(item.key)
      if (!old || (item.at ?? 0) > (old.at ?? 0)) out.set(item.key, item)
    }
    return JSON.stringify([...out.values()].sort((x, y) => (x.at ?? 0) - (y.at ?? 0)))
  }
  if (/^lf-rules-/.test(key)) {
    const out = parse<Record<string, { at: number }>>(a.value, {})
    for (const [id, rule] of Object.entries(parse<Record<string, { at: number }>>(b.value, {}))) if (!out[id] || rule.at > out[id].at) out[id] = rule
    return JSON.stringify(out)
  }
  if (/^lf-exam-/.test(key)) {
    const all = [...parse<{ at?: number }[]>(a.value, []), ...parse<{ at?: number }[]>(b.value, [])]
    const unique = [...new Map(all.map((r) => [JSON.stringify(r), r])).values()]
    return JSON.stringify(unique.sort((x, y) => (x.at ?? 0) - (y.at ?? 0)).slice(-10))
  }
  if (/^lf-(step|round)-/.test(key)) return String(Math.max(Number(a.value) || 0, Number(b.value) || 0))
  if (/^lf-best-/.test(key)) return String(Math.min(...[Number(a.value), Number(b.value)].filter((n) => n > 0)))
  return newest
}
