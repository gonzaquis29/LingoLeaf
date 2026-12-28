import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
// @ts-expect-error -- no aporta tipos propios
import AnkiExport from 'anki-apkg-export'

export const runtime = 'nodejs'

interface ExportableCard {
  word: string
  translation: string
  context?: string
}

// Anki interpreta HTML: el texto del usuario entra escapado.
const escapeHtml = (text: string) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function POST(req: NextRequest) {
  if (!(await getUserId(await createClient()))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { deckName, items }: { deckName?: string; items: ExportableCard[] } = await req.json()

  if (!Array.isArray(items) || items.length === 0 || items.length > 5000) {
    return NextResponse.json({ error: 'No hay tarjetas para exportar' }, { status: 400 })
  }

  const apkg = new AnkiExport(deckName || 'Lingoleaf')
  for (const item of items) {
    const front = item.context ? `${escapeHtml(item.word)}<br><i>${escapeHtml(item.context)}</i>` : escapeHtml(item.word)
    apkg.addCard(front, escapeHtml(item.translation))
  }

  const zip: Buffer = await apkg.save()

  return new NextResponse(new Uint8Array(zip), {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${(deckName || 'Lingoleaf').replace(/[^a-zA-Z0-9-_]/g, '_')}.apkg"`,
    },
  })
}
