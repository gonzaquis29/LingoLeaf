// Acepta los enlaces habituales (watch, youtu.be, shorts, embed, live). Devuelve null si no es YouTube.
export function youtubeId(link: string): string | null {
  try {
    const url = new URL(link.trim())
    const host = url.hostname.replace(/^(www|m)\./, '')
    let id: string | null = null
    if (host === 'youtu.be') id = url.pathname.slice(1)
    else if (host === 'youtube.com') id = url.searchParams.get('v') ?? url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1] ?? null
    return id && /^[\w-]{11}$/.test(id) ? id : null
  } catch {
    return null
  }
}
