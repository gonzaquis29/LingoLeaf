// Audio gratuito. Palabras: grabaciones de hablantes reales de Lingua Libre en Wikimedia Commons.
// Lecturas: libros de dominio público leídos por voluntarios de LibriVox (se reproducen desde archive.org).
const LINGUA_LIBRE: Record<string, string> = { fr: 'Q150 (fra)', zh: 'Q9192 (cmn)', de: 'Q188 (deu)', en: 'Q1860 (eng)', es: 'Q1321 (spa)' }

export interface Recording {
  url: string
  speaker: string
  license: string
  page: string
}

const cache = new Map<string, Recording | null>()

export async function findRecording(word: string, language: string): Promise<Recording | null> {
  const code = LINGUA_LIBRE[language]
  if (!code) return null
  const clean = word.trim().toLowerCase().replace(/’/g, "'")
  const key = `${language}:${clean}`
  if (cache.has(key)) return cache.get(key)!
  const escaped = clean.replace(/[.*+?^${}()|[\]\\/"<>#@&~]/g, '\\$&')
  // La búsqueda distingue mayúsculas: en alemán los nombres se graban con la primera en mayúscula.
  const first = clean[0]?.toUpperCase()
  const pattern = first && first !== clean[0] ? `[${clean[0]}${first}]${escaped.slice(1)}` : escaped
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    generator: 'search',
    gsrnamespace: '6',
    gsrlimit: '3',
    gsrsearch: `intitle:/LL-${code.replace(/[()]/g, '\\$&')}-.*-${pattern}\\.wav/`,
    prop: 'videoinfo',
    viprop: 'url|derivatives|extmetadata',
    viextmetadatafilter: 'LicenseShortName',
  })
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`)
  if (!res.ok) throw new Error(String(res.status))
  const data = await res.json()
  if (data.error) throw new Error(data.error.code)
  const pages: {
    title: string
    videoinfo?: { url: string; descriptionurl: string; derivatives?: { type: string; src: string }[]; extmetadata?: { LicenseShortName?: { value: string } } }[]
  }[] = Object.values(data.query?.pages ?? {})
  const found = pages.find((p) => p.videoinfo?.length)
  const info = found?.videoinfo?.[0]
  const recording = info
    ? {
        url: info.derivatives?.find((d) => d.type.includes('mpeg'))?.src ?? info.url,
        speaker: found!.title.replace(/^File:LL-Q\d+ \(\w+\)-/, '').split('-')[0],
        license: info.extmetadata?.LicenseShortName?.value ?? '',
        page: info.descriptionurl,
      }
    : null
  cache.set(key, recording)
  return recording
}

// Lecturas con grabación. La clave es el título exacto del texto.
export const TEXT_AUDIO: Record<string, { url: string; page: string }> = Object.fromEntries(
  (
    [
      ['Le Corbeau et le Renard', 'fables_lafontaine_01_librivox', 'fables_01_02_lafontaine_64kb.mp3'],
      ['La Cigale et la Fourmi', 'fables_lafontaine_01_librivox', 'fables_01_01_lafontaine_64kb.mp3'],
      ['Le petit Chaperon rouge', 'contes_temps_passe_librivox', 'contes_du_temps_passe_02_perrault_64kb.mp3'],
      ['一件小事', 'call_to_arms_jl_librivox', 'calltoarms_06_lu_64kb.mp3'],
    ] as const
  ).map(([title, item, file]) => [title, { url: `https://archive.org/download/${item}/${file}`, page: `https://archive.org/details/${item}` }])
)
