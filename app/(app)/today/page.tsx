import type { Metadata } from 'next'
import { lessonsOf } from '@/lib/course'
import { courseProfile, myWords } from '@/lib/courseProfile'
import { listeningItems, heardItems } from '@/lib/practice'
import { shiftDay } from '@/lib/streak'
import { languageName, levelLabel, levelStep } from '@/lib/languages'
import { textWords } from '@/lib/textWords'
import { shuffledOrder } from '@/lib/shuffle'
import { HERO, unitPhoto } from '@/lib/photos'
import { Page } from '@/components/Layout/Page'
import { TodayHero, TodayPlan, WeekPanel, WhyPanel } from '@/components/Home/Today'
import { Credit, ItemQuiz, PlayButton } from '@/components/Course/Items'

export const metadata: Metadata = { title: 'Hoy' }

export default async function TodayPage() {
  const { supabase, userId, lang, today, start, streak, header, words: dueWords, rules } = await courseProfile()
  const units = lessonsOf(lang)
  const lessons = units.map((u) => ({ id: u.id, title: u.title, level: u.level, levelText: levelLabel(u.level, lang), words: u.words.length, intro: u.intro, photo: unitPhoto(u.id, lang) }))
  const sentences = units.flatMap((u) => u.real ?? [])
  const week = Array.from({ length: 7 }, (_, i) => shiftDay(today, i - 6))

  const [{ data: stats }, { data: texts }, { data: progress }, words, { count: reviewed }] = await Promise.all([
    supabase.from('daily_stats').select('date, words_seen').eq('user_id', userId).gte('date', week[0]),
    supabase.from('texts').select('id, title, content, word_count, level').eq('language', lang).neq('source_type', 'archived').order('created_at', { ascending: true }).limit(80),
    supabase.from('reading_progress').select('text_id, completed, last_read_at').eq('user_id', userId),
    myWords(supabase, userId, lang),
    supabase.from('vocabulary').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('language', lang).gte('last_reviewed_at', start),
  ])
  const byDay = new Map((stats ?? []).map((s) => [s.date as string, s.words_seen as number]))

  // Lecturas sin terminar, con cuánto de cada una ya se conoce.
  const read = new Set((progress ?? []).filter((p) => p.completed).map((p) => p.text_id))
  const known = new Set(words.filter((w) => w.status === 'known').map((w) => w.word.toLowerCase()))
  const readings = (texts ?? [])
    .filter((t) => !read.has(t.id))
    .sort((a, b) => levelStep(a.level) - levelStep(b.level))
    .map((text) => {
      const inText = [...textWords(text.id, text.content, lang)]
      const tenths = inText.length ? Math.round((10 * inText.filter((w) => known.has(w)).length) / inText.length) : 0
      return { id: text.id as string, title: text.title as string, step: levelStep(text.level), detail: `Lectura ${levelLabel(text.level, lang)} · ${text.word_count} palabras${tenths ? ` · conoces ${tenths} de cada 10` : ''}` }
    })
  const readToday = (progress ?? []).some((p) => p.completed && p.last_read_at >= start)

  // La frase y la escucha cambian cada día. Con voces grabadas si las hay; si no, con la del dispositivo.
  const phrase = sentences.length ? sentences[shuffledOrder(`${today}-phrase-${lang}`, sentences.length)[0]] : undefined
  const easy = units.filter((u) => levelStep(u.level) === 1)
  const listening = sentences.length >= 4 ? listeningItems(lang, sentences, `${today}-${lang}`, 3) : easy.length ? heardItems(easy, `${today}-${lang}`, 3) : []

  return (
    <Page header={header}>
      <div className="flex flex-col gap-7 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-8">
        <div className="flex min-w-0 flex-col gap-7">
          <TodayHero language={lang} lessons={lessons} photo={HERO[lang] ?? HERO.fr} langName={languageName(lang)} words={dueWords} />
          <TodayPlan language={lang} lessons={lessons} words={dueWords} rules={rules.length} reviewed={reviewed ?? 0} readings={readings} readToday={readToday} />
          {listening.length > 0 && (
            <section className="lf-panel lg:!p-6">
              <h2 className="text-lg font-extrabold">Escucha del día</h2>
              <ItemQuiz items={listening} single />
            </section>
          )}
        </div>
        <div className="flex flex-col gap-6">
          <WeekPanel streak={streak} today={today} days={week.map((d) => [d, byDay.get(d) ?? 0])} />
          <WhyPanel language={lang} />
          {phrase && (
            <section className="rounded-[22px] p-5 text-white" style={{ background: 'var(--accent-strong)' }}>
              <h2 className="text-sm font-bold" style={{ color: 'var(--lime)' }}>Frase del día</h2>
              <p className="mt-1 text-xl font-bold" lang={lang}>{phrase.text}</p>
              <p className="mb-3 text-base">{phrase.translation}</p>
              <PlayButton src={phrase.audio} /> <Credit light>Voz: {phrase.voice} ({phrase.license}). Texto: {phrase.by}, Tatoeba (CC BY 2.0 FR).</Credit>
            </section>
          )}
        </div>
      </div>
    </Page>
  )
}
