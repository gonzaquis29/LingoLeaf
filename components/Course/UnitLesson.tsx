import Link from 'next/link'
import { lessonsOf, type Section, type Unit } from '@/lib/course'
import { lookup } from '@/lib/dictionary'
import { knownTranslations } from '@/lib/translate'
import { levelLabel } from '@/lib/languages'
import { tokenizeText } from '@/lib/tokenize'
import { lessonRounds, listeningItems } from '@/lib/practice'
import { END_PHOTO, unitPhoto } from '@/lib/photos'
import { InteractiveText, type VocabEntry } from '@/components/Reader/InteractiveText'
import { Photo } from '@/components/Shared/Photo'
import { Word } from '@/components/Shared/Word'
import { Quiz } from '@/components/Course/Quiz'
import { FinishedItems } from '@/components/Course/Quiz'
import { Lines, RealSentences, WordGroup, type LineText } from '@/components/Course/Spoken'
import { Lesson, type Part, type Step } from '@/components/Course/Lesson'
import { Speaking, Writing } from '@/components/Course/Speaking'
import { BuildSentence, Dictation, ListenAndChoose, type Phrase } from '@/components/Course/Exercises'

// Una lección completa: palabras, diálogo, gramática, escucha, hablar y escribir, y práctica.
export async function UnitLesson({ unit, vocab, streak = 0, sample }: { unit: Unit; vocab: Record<string, VocabEntry>; streak?: number; sample?: boolean }) {
  const lang = unit.language
  const zh = lang === 'zh'
  const sound = async (text: string) => (zh ? (await lookup(text, 'zh'))?.pinyin : undefined)
  const words = await Promise.all(unit.words.map(async ([word, meaning, gender]) => ({ word, meaning, gender, pinyin: await sound(word), context: unit.context[word] })))

  async function tappable(text: string): Promise<LineText> {
    const { sentences, tokens } = tokenizeText(text, lang)
    const inText = [...new Set(tokens.filter((t) => t.isWordLike).map((t) => t.text.toLowerCase()))]
    return { sentences, tokens, glosses: await knownTranslations(inText, lang, 'es') }
  }

  async function block(section: Section, n: number): Promise<Part> {
    return {
      title: section.title,
      exercise: section.questions.length > 0,
      body: (
        <>
          {section.kind === 'reading'
            ? <InteractiveText {...await tappable(section.text)} language={lang} nativeLanguage="es" initialVocab={vocab} prefetch={false} />
            : <Lines lines={section.lines} texts={await Promise.all(section.lines.map(([, said]) => tappable(said)))} language={lang} hidden={section.kind === 'listening'} />}
          {section.questions.length > 0 && (
            <div className="lf-panel mt-5">
              <h3 className="text-sm font-bold" style={{ color: 'var(--muted)' }}>Comprueba si entendiste</h3>
              <Quiz language={lang} id={`${unit.id}-s${n}`} questions={section.questions} />
            </div>
          )}
        </>
      ),
    }
  }
  const all = await Promise.all(unit.sections.map(async (s, n) => ({ kind: s.kind, ...(await block(s, n)) })))
  const talk = all.filter((x) => x.kind !== 'listening')
  const heard = all.filter((x) => x.kind === 'listening')

  // Frases de la lección, para armarlas pieza por pieza y para decirlas en voz alta.
  const segmenter = new Intl.Segmenter('zh', { granularity: 'word' })
  const said = [...unit.sections.flatMap((s) => s.lines.map(([, text, meaning]) => [text, meaning])), ...unit.grammar.flatMap((g) => g.examples)].filter(([text, meaning]) => text && meaning && !/[=+/]/.test(text))
  const phrases: Phrase[] = said
    .map(([text, meaning]) => ({ text, meaning, parts: zh ? [...segmenter.segment(text)].filter((p) => p.isWordLike).map((p) => p.segment) : text.split(' ').filter((p) => !/^[?!:;.«»]+$/.test(p)) }))
    .filter((p) => p.parts.length >= 3 && p.parts.length <= 9)
    .slice(0, 8)
  const spoken = await Promise.all(
    said.filter(([text]) => text.length <= 70).slice(0, 6).map(async ([text, meaning]) => ({
      text,
      meaning,
      pinyin: zh ? (await Promise.all([...segmenter.segment(text)].map(async (p) => (p.isWordLike ? ((await sound(p.segment))?.split(' / ')[0] ?? '') : '')))).filter(Boolean).join(' ') : undefined,
    }))
  )

  const listen: Part[] = [
    ...heard,
    ...(words.length >= 4 ? [
      { title: 'Escucha y elige', exercise: true, body: <ListenAndChoose id={unit.id} words={words} language={lang} /> },
      { title: 'Dictado', exercise: true, body: <Dictation id={unit.id} words={words} language={lang} /> },
    ] : []),
    ...(unit.real ? [
      { title: 'Hablantes reales', body: <RealSentences sentences={unit.real} /> },
      { title: 'Escucha y responde', exercise: true, body: <FinishedItems items={listeningItems(lang, unit.real, unit.id, 5)} /> },
    ] : []),
  ]
  const produce: Part[] = [
    ...(phrases.length ? [{ title: 'Ordena la frase', exercise: true, body: <BuildSentence phrases={phrases} language={lang} /> }] : []),
    ...(spoken.length ? [{ title: 'Dilo en voz alta', exercise: true, body: <Speaking phrases={spoken} language={lang} /> }] : []),
    ...(unit.writing ? [{ title: 'Escribe', exercise: true, body: <Writing id={unit.id} task={unit.writing.task} model={unit.writing.model} language={lang} /> }] : []),
  ]

  // De a cuatro palabras; si sobra una o dos, van con las anteriores.
  const groups: (typeof words)[] = []
  for (let from = 0; from < words.length; ) {
    const size = words.length - from <= 6 && words.length - from > 4 ? Math.ceil((words.length - from) / 2) : 4
    groups.push(words.slice(from, from + size))
    from += size
  }

  const steps: Step[] = [
    ...(groups.length ? [{ key: 'words' as const, label: 'Palabras', parts: groups.map((g, n) => ({ title: groups.length > 1 ? `Palabras nuevas, grupo ${n + 1}` : 'Palabras nuevas', exercise: g.length > 1, body: <WordGroup words={g} language={lang} /> })) }] : []),
    ...(talk.length ? [{ key: 'talk' as const, label: talk.some((x) => x.kind === 'dialogue') ? 'Diálogo' : 'Lectura', parts: talk }] : []),
    ...(unit.grammar.length ? [{ key: 'grammar' as const, label: 'Gramática', parts: unit.grammar.map((g, n) => {
      // Si hay preguntas de sobra, dos se hacen aquí mismo, con la regla a la vista.
      const now = g.questions.length > 3 ? g.questions.slice(0, 2) : []
      return {
        title: g.title,
        exercise: now.length > 0,
        body: (
          <>
            <div className="lf-panel">
              {g.body.split('¶').map((p) => <p key={p} className="mb-2 text-base last:mb-0">{p.trim()}</p>)}
              <ul className="mt-3 flex flex-col gap-2">
                {g.examples.map(([example, meaning]) => (
                  <li key={example} className="border-l-4 pl-3 text-base" style={{ borderColor: 'var(--lime)' }}><b lang={lang}>{example}</b> <span style={{ color: 'var(--muted)' }}>{meaning}</span></li>
                ))}
              </ul>
            </div>
            {now.length > 0 && <div className="lf-panel mt-4"><h3 className="text-sm font-bold" style={{ color: 'var(--muted)' }}>Pruébalo con la regla delante</h3><Quiz language={lang} id={`${unit.id}-g${n}`} questions={now} /></div>}
          </>
        ),
      }
    }) }] : []),
    ...(listen.length ? [{ key: 'listen' as const, label: 'Escucha', parts: listen }] : []),
    ...(produce.length ? [{ key: 'speak' as const, label: 'Habla y escribe', parts: produce }] : []),
    { key: 'practice', label: 'Práctica', parts: [] },
  ]

  const lessons = lessonsOf(lang)
  const next = lessons[lessons.findIndex((u) => u.id === unit.id) + 1]
  const back = sample ? { href: '/', label: 'Inicio' } : { href: '/course', label: 'Curso' }

  return (
    <Lesson
      id={unit.id}
      steps={steps}
      rounds={lessonRounds(unit, Object.fromEntries(words.map((w) => [w.word, w.pinyin])))}
      back={<Link href={back.href} className="lf-round" aria-label={`Volver a ${back.label}`}>←</Link>}
      hero={
        <div className="lf-hero min-h-[230px] lg:min-h-[280px]">
          <Photo src={unitPhoto(unit.id, lang)} eager sizes="(min-width: 1024px) 1200px, 100vw" />
          <div className="p-5 lg:p-9">
            <Link href={back.href} className="text-sm font-bold">← {back.label}</Link>
            <p className="mt-2 text-sm font-bold" style={{ color: 'var(--lime)' }}>{levelLabel(unit.level, lang)}</p>
            <h1 className="text-2xl font-extrabold leading-tight">{unit.title}</h1>
            <p className="mt-1 max-w-[60ch] text-base">{unit.intro}</p>
            {unit.can && <ul className="mt-3 flex flex-col gap-1 text-sm">{unit.can.map((c) => <li key={c} className="flex gap-2"><span aria-hidden="true" style={{ color: 'var(--lime)' }}>✓</span>{c}</li>)}</ul>}
          </div>
        </div>
      }
      aside={
        <div className="flex flex-col gap-4">
          {unit.grammar.length > 0 && (
            <section className="lf-panel">
              <h2 className="mb-2 font-extrabold">Apuntes</h2>
              {unit.grammar.map((g) => (
                <div key={g.title} className="mb-3 text-sm last:mb-0">
                  <b className="block">{g.title}</b>
                  {g.examples.slice(0, 2).map(([example, meaning]) => <p key={example}>{example} <span style={{ color: 'var(--muted)' }}>{meaning}</span></p>)}
                </div>
              ))}
            </section>
          )}
          {words.length > 0 && (
            <section className="lf-panel">
              <h2 className="mb-2 font-extrabold">Palabras clave</h2>
              <ul className="flex flex-col gap-1 text-sm">
                {words.slice(0, 8).map((w) => <li key={w.word} className="flex justify-between gap-3"><b><Word word={w.word} gender={w.gender} /></b><span className="text-right" style={{ color: 'var(--muted)' }}>{w.meaning}</span></li>)}
              </ul>
            </section>
          )}
        </div>
      }
      finish={{
        id: unit.id,
        language: lang,
        words: words.map(({ word, meaning, context }) => ({ word, meaning, context: context === word ? undefined : context })),
        goal: unit.title,
        rules: unit.grammar.flatMap((g, n) => (g.questions.length ? [`${unit.id}-g${n}`] : [])),
        can: unit.can,
        photo: END_PHOTO[lang] ?? END_PHOTO.fr,
        streak: Math.max(1, streak),
        next: next && { id: next.id, title: next.title, photo: unitPhoto(next.id, lang) },
        sample,
      }}
    />
  )
}
