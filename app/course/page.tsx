import Link from 'next/link'
import { COURSE } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { PHOTO_IDS, photoPage, unitPhoto } from '@/lib/photos'
import { Header } from '@/components/Layout/Header'
import { DoneMark } from '@/components/Course/Done'
import { MistakeCount } from '@/components/Course/Mistakes'
import { CoursePath } from '@/components/Home/Path'
import { languageName } from '@/lib/languages'
import { uiLangFromNative } from '@/lib/i18n/t'

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'B2-C1', 'C1', 'C2', 'HSK1', 'HSK2', 'HSK3']

export default async function CoursePage() {
  const { header, profile } = await courseProfile()
  const mine = COURSE.filter((u) => u.language === header.activeLang)
  const lessons = mine.filter((u) => !u.minutes).sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level))
  const exams = mine.filter((u) => u.minutes)
  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-4 pb-24 pt-5 lg:grid lg:max-w-[1320px] lg:grid-cols-[minmax(0,1fr)_320px] lg:content-start lg:items-start lg:gap-x-8 lg:px-8 lg:pt-7">
        <h1 className="mb-4 text-[30px] lg:col-span-2 font-extrabold">Curso de {languageName(header.activeLang, uiLangFromNative(profile.native_language)).toLowerCase()}</h1>
        <div className="min-w-0">
        {mine.length === 0 && <p>Todavía no hay curso para este idioma. Cambia a francés, chino o inglés arriba.</p>}
        <CoursePath language={header.activeLang} lessons={lessons.map((u) => ({ id: u.id, title: u.title, level: u.level, words: u.words.length, photo: unitPhoto(u.id, u.language) }))} />
        </div>
        <div className="lg:sticky lg:top-6">
        {exams.length > 0 && (
          <section className="rounded-[22px] p-5 text-white" style={{ background: 'var(--accent-strong)' }}>
            <h2 className="text-lg font-extrabold">Simulacros</h2>
            <p className="mb-3 text-xs opacity-70">No son material oficial de ningún examen.</p>
            <ul className="flex flex-col gap-2">
              {exams.map((u) => (
                <li key={u.id}>
                  <Link href={`/course/${u.id}`} className="lf-tap flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3">
                    <span>
                      <b><DoneMark id={u.id} />{u.title}</b>
                      <span className="block text-xs opacity-70">{u.level} · {u.minutes} min</span>
                    </span>
                    <span className="lf-btn lf-btn-lime !px-4 !py-2">Empezar</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <nav className="mt-5 flex flex-wrap gap-3">
          <Link href="/level" className="lf-btn lf-btn-soft">Prueba de nivel</Link>
          <Link href="/mistakes" className="lf-btn lf-btn-soft">Mis errores (<MistakeCount language={header.activeLang} />)</Link>
        </nav>
        <p className="mt-6 flex flex-wrap gap-x-2 text-[11px]" style={{ color: 'var(--muted)' }}>
          Fotos de Pexels:
          {PHOTO_IDS.map((id, n) => (
            <a key={id} href={photoPage(id)} target="_blank" rel="noreferrer" className="underline">{n + 1}</a>
          ))}
        </p>
        </div>
      </main>
    </>
  )
}
