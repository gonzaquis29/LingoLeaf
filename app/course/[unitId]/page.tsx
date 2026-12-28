import Link from 'next/link'
import { notFound } from 'next/navigation'
import { COURSE, type Section } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { lookup } from '@/lib/dictionary'
import { knownTranslations } from '@/lib/translate'
import { blank } from '@/lib/cloze'
import { tokenizeText } from '@/lib/tokenize'
import { Header } from '@/components/Layout/Header'
import { InteractiveText } from '@/components/Reader/InteractiveText'
import { Quiz } from '@/components/Course/Quiz'
import { ItemQuiz } from '@/components/Course/Items'
import { Exam, type ExamPart } from '@/components/Course/Exam'
import { listeningItems } from '@/lib/practice'
import { Lines, ListenAndChoose, RealSentences, WordList } from '@/components/Course/Spoken'
import { Lesson, type Step } from '@/components/Course/Lesson'
import type { PracticeItem } from '@/components/Course/Practice'
import { END_PHOTO, unitPhoto } from '@/lib/photos'
import { BuildSentence, Dictation, type Phrase } from '@/components/Course/Exercises'
import { COLORS } from '@/lib/theme'
import type { WordStatus } from '@/types'

export default async function UnitPage({ params }: { params: Promise<{ unitId: string }> }) {
  const { unitId } = await params
  const unit = COURSE.find((u) => u.id === unitId)
  if (!unit) notFound()
  const { supabase, userId, profile, header } = await courseProfile()

  if (unit.minutes) {
    const parts: ExamPart[] = unit.sections.map((section, n) => ({
      skill: section.kind === 'reading' ? 'Lectura' : 'Escucha',
      title: section.title,
      text: section.kind === 'reading' ? section.text : undefined,
      lines: section.kind === 'reading' ? undefined : section.lines,
      items: section.questions.map((q, i) => ({ ...q, key: `${unit.id}-s${n}-${i}`, language: unit.language })),
    }))
    const recorded = COURSE.filter((u) => u.language === unit.language).flatMap((u) => u.real ?? [])
    const voices = listeningItems(unit.language, recorded, unit.id, 6)
    if (voices.length) parts.push({ skill: 'Escucha', title: 'Frases con voces reales', items: voices })
    return (
      <>
        <Header {...header} />
        <main className="mx-auto w-full max-w-[720px] flex-1 px-5 pb-24 pt-8">
          <Link href="/course" className="text-sm underline">← Curso</Link>
          <h1 className="font-jakarta mb-2 mt-4 text-2xl font-extrabold">{unit.title}</h1>
          <p className="text-[15px]">{unit.intro}</p>
          <Exam id={unit.id} language={unit.language} minutes={unit.minutes} parts={parts} />
        </main>
      </>
    )
  }

  const words = await Promise.all(
    unit.words.map(async ([word, meaning]) => ({ word, meaning, pinyin: unit.language === 'zh' ? (await lookup(word, 'zh'))?.pinyin : undefined }))
  )

  const { data: vocabRows } = await supabase.from('vocabulary').select('id, word, translation, status, repetitions').eq('user_id', userId).eq('language', unit.language)
  const initialVocab = Object.fromEntries(
    (vocabRows ?? []).map((v) => [v.word.toLowerCase(), { id: v.id, translation: v.translation, status: v.status as WordStatus, repetitions: v.repetitions }])
  )

  async function reading(section: Section) {
    const { sentences, tokens } = tokenizeText(section.text, unit!.language)
    const inText = [...new Set(tokens.filter((t) => t.isWordLike).map((t) => t.text.toLowerCase()))]
    return (
      <InteractiveText
        sentences={sentences}
        tokens={tokens}
        language={unit!.language}
        nativeLanguage={profile.native_language}
        initialVocab={initialVocab}
        glosses={await knownTranslations(inText, unit!.language, profile.native_language)}
        prefetch={false}
      />
    )
  }

  // Frases de la lección (ejemplos y diálogos) para armarlas pieza por pieza.
  const segmenter = new Intl.Segmenter('zh', { granularity: 'word' })
  const phrases: Phrase[] = [
    ...unit.grammar.flatMap((g) => g.examples),
    ...unit.sections.flatMap((s) => s.lines.map(([, said, meaning]) => [said, meaning])),
  ]
    .map(([text, meaning]) => ({
      text,
      meaning,
      parts: unit.language === 'zh' ? [...segmenter.segment(text ?? '')].filter((p) => p.isWordLike).map((p) => p.segment) : (text ?? '').split(' ').filter((p) => !/^[?!:;.]+$/.test(p)),
    }))
    .filter((p) => p.meaning && !p.text.includes('=') && p.parts.length >= 3 && p.parts.length <= 9)
    .slice(0, 8)
  const lessons = COURSE.filter((u) => u.language === unit.language && !u.minutes)
  // Cada tarjeta lleva una frase donde aparece la palabra: de esta lección o, si no, del resto del curso.
  const sentencesOf = (u: typeof unit) => [
    ...u.grammar.flatMap((g) => g.examples.map(([example]) => example)),
    ...u.sections.flatMap((x) => [...x.lines.map(([, said]) => said), ...(x.text ? tokenizeText(x.text, u.language).sentences : [])]),
    ...(u.real ?? []).map((r) => r.text),
  ]
  const examples = [unit, ...COURSE.filter((u) => u.language === unit.language && u.id !== unit.id)]
    .flatMap(sentencesOf)
    .filter((x): x is string => !!x && !x.includes('='))

  const nextUnit = lessons[lessons.findIndex((u) => u.id === unit.id) + 1]
  const items: PracticeItem[] = unit.grammar.flatMap((g, n) =>
    g.questions.map((q, i) => ({ ...q, key: `${unit.id}-g${n}-${i}`, language: unit.language, rule: { title: g.title, example: g.examples[0]?.join(' · ') } }))
  )

  async function block(section: Section, n: number) {
    return (
      <section key={n} className="mb-8">
        <p className="text-xs font-bold" style={{ color: 'var(--muted)' }}>{{ dialogue: 'Diálogo', reading: 'Lectura', listening: 'Comprensión oral' }[section.kind]}</p>
        <h2 className="mb-2 text-[22px] font-extrabold">{section.title}</h2>
        {section.kind === 'reading' ? await reading(section) : <Lines lines={section.lines} language={unit!.language} hidden={section.kind === 'listening'} />}
        {section.source && (
          <a className="mt-2 block text-xs underline" style={{ color: COLORS.muted }} href={section.source} target="_blank" rel="noreferrer">
            Texto real de Wikipedia (CC BY-SA 4.0), más difícil que la lección
          </a>
        )}
        {section.questions.length > 0 && (
          <div className="lf-panel mt-4">
            <b className="text-xs" style={{ color: 'var(--muted)' }}>Comprueba</b>
            <Quiz language={unit!.language} id={`${unit!.id}-s${n}`} questions={section.questions} />
          </div>
        )}
      </section>
    )
  }
  const talk = await Promise.all(unit.sections.map((s, n) => (s.kind === 'listening' ? null : block(s, n))))
  const heard = await Promise.all(unit.sections.map((s, n) => (s.kind === 'listening' ? block(s, n) : null)))

  const steps: (Step | false)[] = [
    words.length > 0 && { key: 'words', label: 'Palabras', body: (
      <section>
        <h2 className="mb-3 text-[22px] font-extrabold">Vocabulario</h2>
        <WordList words={words} language={unit.language} />
      </section>
    ) },
    talk.some(Boolean) && { key: 'talk', label: 'Diálogo', body: <>{talk}</> },
    unit.grammar.length > 0 && { key: 'grammar', label: 'Gramática', body: (
      <div className="flex flex-col gap-4">
        {unit.grammar.map((g, n) => (
          <section key={n} className="lf-panel">
            <h2 className="mb-1 text-lg font-extrabold">{g.title}</h2>
            <p className="text-[15px]">{g.body}</p>
            <ul className="mt-2 flex flex-col gap-1">
              {g.examples.map(([example, meaning]) => (
                <li key={example} className="text-[15px]"><b>{example}</b> <span style={{ color: COLORS.muted }}>{meaning}</span></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    ) },
    (words.length > 0 || heard.some(Boolean) || !!unit.real) && { key: 'listen', label: 'Escucha', body: (
      <>
        {heard}
        {words.length > 0 && (
          <>
            <section className="mb-8">
              <h2 className="mb-3 text-[22px] font-extrabold">Escucha y elige</h2>
              <ListenAndChoose id={unit.id} words={words} language={unit.language} />
            </section>
            <section className="mb-8">
              <h2 className="mb-3 text-[22px] font-extrabold">Dictado</h2>
              <Dictation id={unit.id} words={words} language={unit.language} />
            </section>
          </>
        )}
        {unit.real && (
          <section>
            <h2 className="mb-3 text-[22px] font-extrabold">Escucha a hablantes reales</h2>
            <RealSentences sentences={unit.real} />
            <h3 className="mt-6 font-extrabold">Escucha y responde</h3>
            <ItemQuiz items={listeningItems(unit.language, unit.real, unit.id, 5)} />
          </section>
        )}
      </>
    ) },
    { key: 'practice', label: 'Práctica', body: phrases.length > 0 && (
      <section className="mt-8">
        <h2 className="mb-3 text-[22px] font-extrabold">Ordena la frase</h2>
        <BuildSentence phrases={phrases} language={unit.language} />
      </section>
    ) },
  ]

  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-4 pb-24 pt-2 lg:max-w-[1320px] lg:px-8 lg:pt-7">
        <div className="lf-hero min-h-[230px] lg:min-h-[280px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={unitPhoto(unit.id, unit.language)} alt="" />
          <div className="p-5">
            <Link href="/course" className="text-sm font-bold opacity-90">← Curso</Link>
            <p className="mt-2 text-xs font-bold" style={{ color: 'var(--lime)' }}>{unit.level.replace('HSK', 'HSK ')}</p>
            <h1 className="text-[28px] font-extrabold leading-tight">{unit.title}</h1>
            <p className="mt-1 text-sm opacity-90">{unit.intro}</p>
          </div>
        </div>
        <Lesson
          id={unit.id}
          steps={steps.filter((x) => !!x)}
          items={items}
          aside={
            <div className="flex flex-col gap-4">
              {unit.grammar.length > 0 && (
                <section className="lf-panel">
                  <h2 className="mb-2 font-extrabold">Apuntes de la lección</h2>
                  {unit.grammar.map((g) => (
                    <div key={g.title} className="mb-3 text-sm last:mb-0">
                      <b className="block">{g.title}</b>
                      {g.examples.slice(0, 2).map(([example, meaning]) => (
                        <p key={example}>{example} <span style={{ color: COLORS.muted }}>{meaning}</span></p>
                      ))}
                    </div>
                  ))}
                </section>
              )}
              {words.length > 0 && (
                <section className="lf-panel">
                  <h2 className="mb-2 font-extrabold">Palabras clave</h2>
                  <ul className="flex flex-col gap-1 text-sm">
                    {words.slice(0, 8).map((w) => (
                      <li key={w.word} className="flex justify-between gap-3"><b>{w.word}</b><span className="text-right" style={{ color: COLORS.muted }}>{w.meaning}</span></li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          }
          finish={{
            id: unit.id,
            language: unit.language,
            words: words.map(({ word, meaning }) => ({ word, meaning, context: examples.find((x) => x.trim() !== word && blank(x, word)) })),
            goal: unit.title,
            photo: END_PHOTO[unit.language] ?? END_PHOTO.fr,
            streak: header.streakDays,
            next: nextUnit && { id: nextUnit.id, title: nextUnit.title, photo: unitPhoto(nextUnit.id, nextUnit.language) },
          }}
        />
      </main>
    </>
  )
}
