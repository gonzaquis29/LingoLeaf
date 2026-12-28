import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { JSDOM } from 'jsdom'
import { Readability } from '@mozilla/readability'
import { detectLanguage } from '@/lib/detectLanguage'
import { fetchPublicPage } from '@/lib/safeFetch'
import { tokenizeText } from '@/lib/tokenize'

// AC US3.2: extrae el contenido principal (sin nav/anuncios/comentarios) con Readability —
// la misma librería detrás de la vista de lectura de Firefox, sin costo ni API key.
export async function POST(req: NextRequest) {
  if (!(await getUserId(await createClient()))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { url } = await req.json()

  if (!url || typeof url !== 'string') {
    return NextResponse.json({ error: 'err_url_missing' }, { status: 400 })
  }

  let parsedUrl: URL
  try {
    parsedUrl = new URL(url)
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) throw new Error('protocol')
  } catch {
    return NextResponse.json({ error: 'err_url_invalid' }, { status: 400 })
  }

  let html: string
  try {
    html = await fetchPublicPage(parsedUrl)
  } catch {
    return NextResponse.json({ error: 'err_url_unreachable' }, { status: 422 })
  }

  let article
  try {
    const dom = new JSDOM(html, { url: parsedUrl.toString() })
    article = new Readability(dom.window.document).parse()
  } catch {
    article = null
  }

  const content = article?.textContent?.trim().replace(/\n{3,}/g, '\n\n')
  // El chino no separa con espacios: las palabras se cuentan con el segmentador del idioma detectado.
  const language = content ? detectLanguage(content) : 'en'
  const wordCount = content ? tokenizeText(content, language).tokens.filter((t) => t.isWordLike).length : 0

  if (!content || wordCount < 15) {
    return NextResponse.json(
      { error: 'err_url_extract' },
      { status: 422 }
    )
  }

  return NextResponse.json({
    title: article?.title?.trim() || '',
    content,
    language,
    wordCount,
  })
}
