import type { Metadata } from 'next'
import Link from 'next/link'
import { courseProfile, myWords } from '@/lib/courseProfile'
import { levelLabel, levelStep, languageName } from '@/lib/languages'
import { LibraryGrid } from '@/components/Library/LibraryGrid'
import { Page } from '@/components/Layout/Page'
import { lessonsOf } from '@/lib/course'
import { textWords } from '@/lib/textWords'
import { pctInfo } from '@/lib/theme'
import { t, tn } from '@/lib/i18n/t'

export const metadata: Metadata = { title: 'Leer' }

export default async function LibraryPage() {
  const { supabase, userId, lang, header } = await courseProfile()
  const [{ data: texts, error }, words, { data: progressRows }] = await Promise.all([
    supabase.from('texts').select('id, title, content, level, word_count, cover_url, owner_id').eq('language', lang).neq('source_type', 'archived').order('created_at', { ascending: true }),
    myWords(supabase, userId, lang),
    supabase.from('reading_progress').select('text_id, progress_pct, completed').eq('user_id', userId).order('last_read_at', { ascending: false }),
  ])
  if (error) throw new Error(`Base de datos: ${error.message}`)
  const status = new Map(words.map((w) => [w.word.toLowerCase(), w.status]))
  const progress = new Map(progressRows?.map((p) => [p.text_id, p]))
  const resumeId = progressRows?.find((p) => !p.completed && texts.some((x) => x.id === p.text_id))?.text_id
  const resume = texts.find((x) => x.id === resumeId)

  return (
    <Page
      header={header}
      title="Leer"
      subtitle={`Lecturas en ${languageName(lang).toLowerCase()} por nivel. Toca cualquier palabra para ver qué significa.`}
      stats={[{ text: tn('stat_texts', texts.length) }, { text: tn('stat_saved', words.length), href: '/vocabulary' }]}
      action={
        <nav className="flex flex-wrap gap-3">
          <Link href="/add" className="lf-btn">+ Agregar texto</Link>
          <Link href="/videos" className="lf-btn lf-btn-soft">Videos</Link>
        </nav>
      }
    >
      {resume && (
        <Link href={`/reader/${resume.id}`} className="lf-panel lf-card mb-6 flex items-center justify-between gap-3">
          <span><small className="block text-xs" style={{ color: 'var(--muted)' }}>{t('library_continue')}</small><b>{resume.title}</b></span>
          <span className="lf-round">→</span>
        </Link>
      )}
      <LibraryGrid
        language={lang}
        lessons={lessonsOf(lang).map((u) => ({ id: u.id, title: u.title, level: u.level, levelText: '', words: 0 }))}
        texts={texts
          .map((text) => {
            const unique = [...textWords(text.id, text.content, lang)]
            const count = (known: boolean) => unique.filter((w) => status.has(w) && (status.get(w) === 'known') === known).length
            const pct = (n: number) => (unique.length ? Math.round((100 * n) / unique.length) : 0)
            const known = count(true)
            const studying = count(false)
            const read = !!progress.get(text.id)?.completed
            return {
              id: text.id as string,
              title: text.title as string,
              level: text.level as string,
              levelText: levelLabel(text.level, lang),
              word_count: text.word_count as number,
              cover_url: text.cover_url as string | null,
              own: text.owner_id === userId,
              read,
              knownPct: pct(known),
              // Sin palabras conocidas todavía no hay dato de dificultad.
              detail: known + studying < 25 ? `${text.word_count < 120 ? 'Corta' : text.word_count < 300 ? 'Mediana' : 'Larga'}, con cada palabra explicada al tocarla` : `${pct(known)} % ${t('library_known')} · ${pct(studying)} % ${t('library_learning')} · ${t(pctInfo(pct(known)).labelKey)}`,
            }
          })
          .sort((a, b) => levelStep(a.level) - levelStep(b.level))}
      />
    </Page>
  )
}
