import type { Metadata } from 'next'
import Link from 'next/link'
import { lookup } from '@/lib/dictionary'
import { search } from '@/lib/dictionary/search'
import { AddButton } from '@/components/Dictionary/AddButton'
import { ListenButton } from '@/components/Audio/ListenButton'
import { Word } from '@/components/Shared/Word'
import { languageName } from '@/lib/languages'
import { courseProfile, missing } from '@/lib/courseProfile'
import { genderOf } from '@/lib/gender'
import { Page } from '@/components/Layout/Page'
import { VocabList, type VocabRow } from '@/components/Vocabulary/VocabList'
import { tn } from '@/lib/i18n/t'
import type { WordStatus } from '@/types'

export const metadata: Metadata = { title: 'Palabras' }

const PAGE = 60
const STATUS = ['new', 'learning', 'known'] as const

export default async function WordsPage({ searchParams }: { searchParams: Promise<{ q?: string; estado?: string; p?: string }> }) {
  const params = await searchParams
  const q = String(params.q ?? '').trim().slice(0, 40)
  const status = STATUS.find((s) => s === params.estado)
  const page = Math.max(1, Math.min(500, Number(params.p) || 1))
  const { supabase, userId, lang, header } = await courseProfile()

  const table = () => supabase.from('vocabulary').select('id, word, translation, context, status, repetitions, due_date', { count: 'exact' }).eq('user_id', userId).eq('language', lang)
  let query = table().order('created_at', { ascending: false }).order('id')
  if (status) query = query.eq('status', status)
  // Comas, paréntesis y comodines tienen significado propio en el filtro de Supabase.
  const safe = q.replace(/[%_,()\\"*:.]/g, ' ').trim()
  if (q) query = safe ? query.or(`word.ilike."%${safe}%",translation.ilike."%${safe}%"`) : query.eq('word', q)
  const [{ data, count, error }, totals, hits] = await Promise.all([
    query.range((page - 1) * PAGE, page * PAGE - 1),
    supabase.rpc('vocabulary_counts', { p_language: lang }),
    q ? search(q, lang) : [],
  ])
  if (error && error.code !== 'PGRST103') throw new Error(`Base de datos: ${error.message}`)
  let counts = totals.data as Record<'all' | WordStatus, number> | null
  if (missing(totals.error)) {
    const [all, ...rest] = await Promise.all([table().limit(1), ...STATUS.map((s) => table().eq('status', s).limit(1))])
    counts = { all: all.count ?? 0, new: rest[0].count ?? 0, learning: rest[1].count ?? 0, known: rest[2].count ?? 0 }
  }
  const rows: VocabRow[] = await Promise.all((data ?? []).map(async (w) => ({ ...w, gender: genderOf(w.word, lang), pinyin: lang === 'zh' ? (await lookup(w.word, 'zh'))?.pinyin : undefined })))
  const pages = Math.ceil((count ?? 0) / PAGE)
  const link = (p: number) => `/vocabulary?${new URLSearchParams({ ...(q && { q }), ...(status && { estado: status }), ...(p > 1 && { p: String(p) }) })}`

  return (
    <Page header={header} width="list" title="Palabras" stats={counts ? [{ text: tn('stat_words', counts.all) }, { text: tn('reader_stat_known', counts.known) }, { text: tn('reader_stat_learning', counts.learning) }] : undefined}>
      <form className="mb-6 flex gap-3" action="/vocabulary" role="search">
        <input name="q" defaultValue={q} key={q} type="search" aria-label="Buscar en tus palabras y en el diccionario" placeholder={lang === 'zh' ? 'Caracteres, pinyin o español' : `En ${languageName(lang).toLowerCase()} o en español`} autoComplete="off" autoCapitalize="off" className="lf-option min-w-0 flex-1 px-4 py-3 text-lg" />
        <button type="submit" className="lf-btn">Buscar</button>
      </form>
      {q && <Link href="/vocabulary" className="mb-4 inline-block text-sm font-bold underline" style={{ color: 'var(--accent)' }}>← Todas mis palabras</Link>}
      {(!q || rows.length > 0) && (
        <>
          {q && <h2 className="mb-2 text-lg font-extrabold">En tus palabras</h2>}
          <VocabList key={`${lang}-${status}-${page}-${q}-${rows.length}`} words={rows} language={lang} status={status} searching={!!q} empty={counts?.all === 0} />
          {pages > 1 && (
            <nav className="mt-6 flex items-center justify-between gap-3" aria-label="Páginas">
              {page > 1 ? <Link className="lf-btn lf-btn-soft" href={link(page - 1)}>← Anteriores</Link> : <span />}
              <span className="text-sm" style={{ color: 'var(--muted)' }}>Página {page} de {pages}</span>
              {page < pages ? <Link className="lf-btn lf-btn-soft" href={link(page + 1)}>Siguientes →</Link> : <span />}
            </nav>
          )}
        </>
      )}
      {q && (
        <section className="mt-8">
          <h2 className="mb-2 text-lg font-extrabold">Diccionario</h2>
          {hits.length === 0 && <p>No encontré «{q}». Prueba con otra forma de escribirla.</p>}
          <ul className="flex flex-col gap-3">
            {hits.map((h, i) => (
              <li key={`${h.word}-${i}`} className="lf-panel flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xl font-extrabold" lang={lang}><Word word={h.word} gender={genderOf(h.word, lang)} /> {h.pinyin && <i className="text-base font-medium">{h.pinyin}</i>}</p>
                  <p className="text-sm" style={{ color: 'var(--muted)' }}>{h.meaning}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <ListenButton word={h.word} language={lang} />
                  <AddButton key={h.word} word={h.word} meaning={h.meaning} language={lang} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Page>
  )
}
