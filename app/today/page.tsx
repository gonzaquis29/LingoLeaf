import Link from 'next/link'
import { COURSE } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { listeningItems } from '@/lib/practice'
import { today } from '@/lib/streak'
import { languageName } from '@/lib/languages'
import { uiLangFromNative } from '@/lib/i18n/t'
import { textWords } from '@/lib/textWords'
import { shuffledOrder } from '@/lib/shuffle'
import { HERO, unitPhoto } from '@/lib/photos'
import { Header } from '@/components/Layout/Header'
import { LessonTiles, TodayHero, TodayPlan } from '@/components/Home/Today'
import { MistakeCount } from '@/components/Course/Mistakes'
import { ItemQuiz, PlayButton } from '@/components/Course/Items'
import type { Language } from '@/types'

const GOAL = 30
const ZONE_DAY = (ago: number) => new Intl.DateTimeFormat('en-CA', { timeZone: process.env.APP_TIMEZONE ?? 'America/Lima' }).format(new Date(Date.now() - ago * 86400000))

export default async function TodayPage() {
  const { supabase, userId, profile, header } = await courseProfile()
  const language = header.activeLang as Language
  const lessons = COURSE.filter((u) => u.language === language && !u.minutes).map((u) => ({ id: u.id, title: u.title, level: u.level, words: u.words.length, intro: u.intro, photo: unitPhoto(u.id, language) }))
  const sentences = COURSE.filter((u) => u.language === language && !u.minutes).flatMap((u) => u.real ?? [])
  const date = today()
  const week = Array.from({ length: 7 }, (_, i) => ZONE_DAY(6 - i))

  const [{ data: stats }, { data: texts }, { data: progress }, { data: known }, { count: reviewed }] = await Promise.all([
    supabase.from('daily_stats').select('date, words_seen').eq('user_id', userId).gte('date', week[0]),
    supabase.from('texts').select('id, title, content, word_count').eq('language', language).order('created_at', { ascending: true }).limit(30),
    supabase.from('reading_progress').select('text_id, completed').eq('user_id', userId),
    supabase.from('vocabulary').select('word').eq('user_id', userId).eq('language', language).eq('status', 'known'),
    supabase.from('vocabulary').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('language', language).gte('last_reviewed_at', `${date}T00:00:00${process.env.APP_UTC_OFFSET ?? '-05:00'}`),
  ])
  const byDay = new Map((stats ?? []).map((s) => [s.date as string, s.words_seen as number]))
  const points = byDay.get(date) ?? 0

  // Una lectura sin terminar, con cuánto de ella ya se conoce.
  const read = new Set((progress ?? []).filter((p) => p.completed).map((p) => p.text_id))
  const text = texts?.find((t) => !read.has(t.id))
  let reading
  if (text) {
    const words = [...textWords(text.id, text.content, language)]
    const knownSet = new Set((known ?? []).map((k) => k.word.toLowerCase()))
    const tenths = words.length ? Math.round((10 * words.filter((w) => knownSet.has(w)).length) / words.length) : 0
    reading = { id: text.id as string, title: text.title as string, detail: `Lectura · ${text.word_count} palabras${tenths ? ` · conoces ${tenths} de cada 10` : ''}` }
  }

  // Frase y grabaciones cambian cada día (hora de Lima).
  const phrase = sentences.length ? sentences[shuffledOrder(`${date}-phrase-${language}`, sentences.length)[0]] : undefined
  const listening = listeningItems(language, sentences, `${date}-${language}`, 4)
  const tools = [
    ['/game', 'Parejas', 'Juego rápido contra el reloj'],
    ['/dictionary', 'Diccionario', 'Busca y guarda palabras'],
    ['/practice', 'Practicar', 'Completa frases de tus textos'],
    ['/vocabulary', 'Vocabulario', 'Tus palabras guardadas'],
    ['/videos', 'Videos', 'Escucha y mira'],
    ['/level', 'Prueba de nivel', 'Para saber por dónde empezar'],
  ]

  return (
    <>
      <Header {...header} />
      <main className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col gap-7 px-4 pb-24 pt-2 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-8 lg:px-8 lg:pt-7">
        <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-8">
          <div className="order-1"><TodayHero language={language} lessons={lessons} photo={HERO[language] ?? HERO.fr} langName={languageName(language, uiLangFromNative(profile.native_language))} /></div>
          <div className="order-2"><TodayPlan language={language} lessons={lessons} due={header.dueCount ?? 0} reviewed={reviewed ?? 0} reading={reading} /></div>
          <div className="order-4 min-w-0 [&>section]:mt-0"><LessonTiles language={language} lessons={lessons} /></div>
        {listening.length > 0 && (
          <section className="lf-panel order-5 lg:[&>div]:grid lg:[&>div]:grid-cols-2 lg:[&>div]:gap-6 lg:[&>div>p]:col-span-2">
            <h2 className="text-lg font-extrabold">Escucha del día</h2>
            <ItemQuiz items={listening} />
          </section>
        )}
        </div>
        <div className="contents lg:flex lg:flex-col lg:gap-6">
          <div className="order-3">
          <section className="lf-panel">
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <h3 className="text-[17px] font-extrabold">{header.streakDays ? `${header.streakDays} ${header.streakDays === 1 ? 'día seguido' : 'días seguidos'}` : 'Empieza tu racha hoy'}</h3>
              <small style={{ color: 'var(--muted)' }}>{points} de {GOAL} puntos hoy</small>
            </div>
            <div className="lf-meter"><i style={{ width: `${Math.min(100, (100 * points) / GOAL)}%` }} /></div>
            <ul className="mt-4 flex justify-between">
              {week.map((d) => {
                const active = (byDay.get(d) ?? 0) > 0
                return (
                  <li key={d} className="flex flex-col items-center gap-1 text-xs font-bold" style={{ color: d === date ? undefined : 'var(--muted)' }}>
                    <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full" style={active ? { background: 'var(--accent)', color: 'var(--lime)' } : d === date ? { border: '2px dashed var(--accent)' } : { background: 'var(--accent-soft)' }}>
                      {active ? '✓' : ''}
                    </span>
                    {'DLMMJVS'[new Date(`${d}T12:00:00Z`).getUTCDay()]}
                  </li>
                )
              })}
            </ul>
            {phrase && (
              <div className="mt-4 rounded-2xl p-4 text-white" style={{ background: 'var(--accent-strong)' }}>
                <small className="font-bold" style={{ color: 'var(--lime)' }}>Frase del día</small>
                <p className="text-[19px] font-bold" lang={language}>{phrase.text}</p>
                <p className="mb-2 text-[13px] opacity-75">{phrase.translation}</p>
                <PlayButton src={phrase.audio} />
                <a className="mt-1 block text-[10.5px] underline opacity-70" href={`https://tatoeba.org/sentences/show/${phrase.id}`} target="_blank" rel="noreferrer">Voz: {phrase.voice} ({phrase.license}) · texto: {phrase.by}, Tatoeba (CC BY 2.0 FR)</a>
              </div>
            )}
          </section>
          </div>
          <div className="order-6">
        <h2 className="mb-3  text-[22px] font-extrabold">Más para hacer</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
          {tools.map(([href, name, hint]) => (
            <li key={href}>
              <Link href={href} className="lf-panel lf-card block h-full">
                <b className="block">{name}</b>
                <span className="text-xs" style={{ color: 'var(--muted)' }}>{hint}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/mistakes" className="lf-panel lf-card block h-full">
              <b className="block">Mis errores</b>
              <span className="text-xs" style={{ color: 'var(--muted)' }}><MistakeCount language={language} /> por corregir</span>
            </Link>
          </li>
        </ul>
          </div>
        </div>
      </main>
    </>
  )
}
