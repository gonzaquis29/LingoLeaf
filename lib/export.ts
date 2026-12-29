import type { VocabularyItem } from '@/types'

type CsvRow = Pick<VocabularyItem, 'word' | 'translation' | 'language' | 'status' | 'created_at'> &
  Partial<Pick<VocabularyItem, 'context'>>

export function toCsv(items: CsvRow[]): string {
  const header = ['word', 'translation', 'context', 'language', 'status', 'created_at']
  const rows = items.map(v => [v.word, v.translation, v.context ?? '', v.language, v.status, v.created_at])
  const escape = (s: string) => `"${String(s).replace(/"/g, '""')}"`
  return [header, ...rows].map(row => row.map(escape).join(',')).join('\n')
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function downloadCsv(items: CsvRow[], filename = 'vocabulario.csv') {
  triggerDownload(new Blob([toCsv(items)], { type: 'text/csv;charset=utf-8;' }), filename)
}

// Archivo de texto que Anki importa directamente (Archivo → Importar). Se genera en el navegador.
export function downloadAnki(items: (Pick<VocabularyItem, 'word' | 'translation'> & { context?: string })[], deckName = 'Lingoleaf') {
  // Anki interpreta HTML: el texto del usuario entra escapado y sin tabuladores ni saltos.
  const clean = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/[\t\r\n]+/g, ' ')
  const rows = items.map((v) => `${clean(v.word)}${v.context ? `<br><i>${clean(v.context)}</i>` : ''}\t${clean(v.translation)}`)
  const header = ['#separator:tab', '#html:true', `#deck:${deckName}`]
  triggerDownload(new Blob([[...header, ...rows].join('\n')], { type: 'text/plain;charset=utf-8;' }), `${deckName}.txt`)
}
