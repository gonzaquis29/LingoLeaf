import Link from 'next/link'
import { COURSE } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { listeningItems } from '@/lib/practice'
import { today } from '@/lib/streak'
import { languageInfo } from '@/lib/languages'
import { Header } from '@/components/Layout/Header'
import { NextLesson } from '@/components/Home/Path'
import { MistakeCount } from '@/components/Course/Mistakes'
import { ItemQuiz } from '@/components/Course/Items'
import type { Language } from '@/types'

const GOAL = 30
const HELLO: Record<Language, string> = { fr: 'Salut !', zh: '你好！', en: 'Hello!', de: 'Hallo!', es: '¡Hola!' }

export default async function TodayPage() {
  const { supabase, userId, header } = await courseProfile()
  const language = header.activeLang as Language
  const lessons = COURSE.filter((u) => u.language === language && !u.minutes)
  const date = today()
  const { data: stats } = await supabase.from('daily_stats').select('words_seen').eq('user_id', userId).eq('date', date).maybeSingle()
  const points = stats?.words_seen ?? 0
  const due = header.dueCount ?? 0
  // Las grabaciones cambian cada día (hora de Lima).
  const listening = listeningItems(language, lessons.flatMap((u) => u.real ?? []), `${date}-${language}`, 4)
  const tools = [
    ['/game', '🧩', 'Parejas', 'Juego rápido contra el reloj'],
    ['/dictionary', '📖', 'Diccionario', 'Busca y guarda palabras'],
    ['/practice', '✍️', 'Practicar', 'Completa frases de tus textos'],
    ['/library', '📚', 'Leer', 'Textos con ayuda al tocar'],
    ['/videos', '🎬', 'Videos', 'Escucha y mira'],
    ['/level', '🎯', 'Prueba de nivel', 'Para saber por dónde empezar'],
  ]

  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-4 pb-24 pt-5">
        <div className="lf-hero flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold opacity-85">{languageInfo(language)?.flag} {header.streakDays ? `🔥 ${header.streakDays} ${header.streakDays === 1 ? 'día' : 'días'} de racha` : 'Empieza tu racha hoy'}</p>
            <h1 className="font-jakarta text-[30px] font-extrabold leading-tight">{HELLO[language]}</h1>
            <p className="text-sm opacity-90">{points >= GOAL ? '¡Meta de hoy cumplida!' : `Te faltan ${GOAL - points} puntos para tu meta de hoy.`}</p>
          </div>
          <div
            className="flex h-[92px] w-[92px] shrink-0 items-center justify-center rounded-full"
            style={{ background: `conic-gradient(#ffd25e ${Math.min(100, (100 * points) / GOAL)}%, rgba(255,255,255,0.25) 0)` }}
            role="img"
            aria-label={`${points} de ${GOAL} puntos hoy`}
          >
            <div className="flex h-[72px] w-[72px] flex-col items-center justify-center rounded-full" style={{ background: 'var(--accent-strong)' }}>
              <b className="text-2xl leading-none">{points}</b>
              <span className="text-[11px] opacity-80">de {GOAL}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <NextLesson language={language} lessons={lessons.map((u) => ({ id: u.id, title: u.title, level: u.level, words: u.words.length }))} />
          <div className="lf-panel flex flex-col">
            <p className="text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>Repaso</p>
            <p className="font-jakarta mt-1 text-xl font-extrabold">{due === 0 ? 'Estás al día' : due === 1 ? '1 tarjeta pendiente' : `${due} tarjetas pendientes`}</p>
            <p className="mb-3 text-sm opacity-70"><MistakeCount language={language} /> errores del curso por corregir</p>
            <Link href="/review" className="lf-btn mt-auto">Repasar</Link>
            <Link href="/mistakes" className="lf-btn lf-btn-soft mt-3">Corregir errores</Link>
          </div>
        </div>

        <h2 className="font-jakarta mb-3 mt-8 text-lg font-extrabold">Más para hacer</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {tools.map(([href, icon, name, hint]) => (
            <li key={href}>
              <Link href={href} className="lf-panel lf-card block h-full">
                <span className="text-3xl" aria-hidden="true">{icon}</span>
                <b className="mt-1 block">{name}</b>
                <span className="text-xs opacity-60">{hint}</span>
              </Link>
            </li>
          ))}
        </ul>

        {listening.length > 0 && (
          <section className="lf-panel mt-8">
            <h2 className="font-jakarta text-lg font-extrabold">Escucha del día</h2>
            <ItemQuiz items={listening} />
          </section>
        )}
      </main>
    </>
  )
}
