import Link from 'next/link'
import { notFound } from 'next/navigation'
import { COURSE, type Section } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { lookup } from '@/lib/dictionary'
import { knownTranslations } from '@/lib/translate'
import { tokenizeText } from '@/lib/tokenize'
import { Header } from '@/components/Layout/Header'
import { InteractiveText } from '@/components/Reader/InteractiveText'
import { Quiz } from '@/components/Course/Quiz'
import { ItemQuiz } from '@/components/Course/Items'
import { Exam, type ExamPart } from '@/components/Course/Exam'
import { listeningItems } from '@/lib/practice'
import { Lines, ListenAndChoose, RealSentences, WordList } from '@/components/Course/Spoken'
import { DoneButton } from '@/components/Course/Done'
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

  const sections = await Promise.all(
    unit.sections.map(async (section, n) => (
      <section key={n} className="mt-10">
        <h2 className="font-jakarta mb-1 text-lg font-bold">
          {{ dialogue: 'Diálogo', reading: 'Lectura', listening: 'Comprensión oral' }[section.kind]}: {section.title}
        </h2>
        {section.kind === 'reading' ? await reading(section) : <Lines lines={section.lines} language={unit.language} hidden={section.kind === 'listening'} />}
        {section.source && (
          <a className="mt-2 block text-xs underline" style={{ color: COLORS.muted }} href={section.source} target="_blank" rel="noreferrer">
            Texto real de Wikipedia (CC BY-SA 4.0), más difícil que la lección
          </a>
        )}
        <Quiz language={unit.language} id={`${unit.id}-s${n}`} questions={section.questions} />
      </section>
    ))
  )

  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-5 pb-24 pt-8">
        <Link href="/course" className="text-sm underline">← Curso</Link>
        <p className="mt-4 text-xs font-bold" style={{ color: COLORS.muted }}>{unit.level}</p>
        <h1 className="font-jakarta mb-2 text-2xl font-extrabold">{unit.title}</h1>
        <p className="text-[15px]">{unit.intro}</p>

        {unit.grammar.map((g, n) => (
          <section key={n} className="mt-9">
            <h2 className="font-jakarta mb-1 text-lg font-bold">{g.title}</h2>
            <p className="text-[15px]">{g.body}</p>
            <ul className="mt-2 flex flex-col gap-1">
              {g.examples.map(([example, meaning]) => (
                <li key={example} className="text-[15px]"><b>{example}</b> <span style={{ color: COLORS.muted }}>{meaning}</span></li>
              ))}
            </ul>
            <Quiz language={unit.language} id={`${unit.id}-g${n}`} questions={g.questions} />
          </section>
        ))}

        {words.length > 0 && (
          <>
            <section className="mt-10">
              <h2 className="font-jakarta mb-3 text-lg font-bold">Vocabulario</h2>
              <WordList words={words} language={unit.language} />
            </section>
            <section className="mt-10">
              <h2 className="font-jakarta mb-3 text-lg font-bold">Escucha y elige</h2>
              <ListenAndChoose id={unit.id} words={words} language={unit.language} />
            </section>
          </>
        )}

        {unit.real && (
          <section className="mt-10">
            <h2 className="font-jakarta mb-3 text-lg font-bold">Escucha a hablantes reales</h2>
            <RealSentences sentences={unit.real} />
            <h3 className="font-jakarta mt-6 font-bold">Escucha y responde</h3>
            <ItemQuiz items={listeningItems(unit.language, unit.real, unit.id, 5)} />
          </section>
        )}

        {sections}

        <div className="mt-12 text-center"><DoneButton id={unit.id} /></div>
      </main>
    </>
  )
}
