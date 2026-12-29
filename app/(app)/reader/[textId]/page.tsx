import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { knownTranslations } from '@/lib/translate'
import { TextPlayer } from '@/components/Audio/TextPlayer'
import { ReadingTracker } from '@/components/Reader/ReadingTracker'
import { courseProfile, myWords } from '@/lib/courseProfile'
import { levelLabel } from '@/lib/languages'
import { Header } from '@/components/Layout/Header'
import { ReadingView } from '@/components/Reader/ReadingView'
import { vocabEntries } from '@/lib/vocabEntries'
import { textPhoto } from '@/lib/photos'
import { GrammarPanel } from '@/components/Reader/GrammarPanel'
import { ComprehensionQuiz } from '@/components/Reader/ComprehensionQuiz'
import { tokenizeText } from '@/lib/tokenize'

export const metadata: Metadata = { title: 'Lectura' }

// Bases antiguas no tienen la columna del idioma: ahí todo está en español.
async function inSpanish<R extends { error: unknown }>(query: (spanishOnly: boolean) => PromiseLike<R>): Promise<R> {
  const result = await query(true)
  return result.error ? query(false) : result
}

export default async function ReaderPage({ params }: { params: Promise<{ textId: string }> }) {
  const { textId } = await params
  if (!/^[0-9a-f-]{36}$/i.test(textId)) notFound()
  const { supabase, userId, profile, header } = await courseProfile()
  const { data: text, error } = await supabase.from('texts').select('id, title, content, language, level, source_type, cover_url').eq('id', textId).maybeSingle()
  if (error) throw new Error(`Base de datos: ${error.message}`)
  if (!text) notFound()

  const { sentences, tokens } = tokenizeText(text.content, text.language)
  const words = [...new Set(tokens.filter((tok) => tok.isWordLike).map((tok) => tok.text.toLowerCase()))]
  const [saved, { data: grammar }, { data: questions }, { data: progress }, glosses] = await Promise.all([
    myWords(supabase, userId, text.language),
    inSpanish((only) => {
      const q = supabase.from('grammar_points').select('id, text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, created_at').eq('text_id', text.id).order('sentence_index')
      return only ? q.eq('explanation_lang', 'es') : q
    }),
    inSpanish((only) => {
      const q = supabase.from('comprehension_questions').select('id, question, options, correct_index').eq('text_id', text.id).order('position')
      return only ? q.eq('explanation_lang', 'es') : q
    }),
    supabase.from('reading_progress').select('completed').eq('user_id', userId).eq('text_id', text.id).maybeSingle(),
    // Significados ya resueltos: tocar una palabra es instantáneo.
    knownTranslations(words, text.language, 'es'),
  ])

  return (
    <>
      <Header {...header} focus />
      <main id="contenido" className="mx-auto flex w-full max-w-[720px] flex-1 flex-col px-4 pb-6 lg:max-w-[1320px] lg:flex-row lg:items-start lg:justify-center lg:gap-8 lg:px-8">
        <ReadingView
          key={text.id}
          sentences={sentences}
          tokens={tokens}
          language={text.language}
          nativeLanguage={profile.native_language}
          textId={text.id}
          initialVocab={vocabEntries(saved)}
          glosses={glosses}
          prefetch={false}
          cover={text.cover_url || textPhoto(text.title, text.language)}
          header={
            <>
              <p className="text-sm font-bold" style={{ color: 'var(--accent)' }}>{levelLabel(text.level, text.language)}</p>
              <h1 className="mb-4 text-2xl font-extrabold leading-tight" lang={text.language}>{text.title}</h1>
            </>
          }
          audio={<TextPlayer title={text.title} />}
        >
          <ReadingTracker textId={text.id} completed={!!progress?.completed} />
          <ComprehensionQuiz questions={questions ?? []} language={text.language} />
        </ReadingView>
        <div className="mt-6 flex flex-col gap-4 lg:sticky lg:top-6 lg:w-[320px] lg:shrink-0">
          <div className="lf-panel hidden text-sm lg:block">
            <b className="block text-base">Toca una palabra</b>
            <span style={{ color: 'var(--muted)' }}>Aquí verás qué significa, cómo suena y podrás guardarla para repasar.</span>
          </div>
          {!!grammar?.length && <GrammarPanel points={grammar} sentences={sentences} />}
        </div>
      </main>
    </>
  )
}
