import type { Metadata } from 'next'
import Link from 'next/link'
import { examsOf, lessonsOf, unitExamsOf } from '@/lib/course'
import { courseProfile } from '@/lib/courseProfile'
import { unitPhoto } from '@/lib/photos'
import { languageName, levelLabel, levelStep } from '@/lib/languages'
import { Page } from '@/components/Layout/Page'
import { MistakeCount } from '@/components/Course/Mistakes'
import { CoursePath } from '@/components/Home/Path'

export const metadata: Metadata = { title: 'Curso' }

export default async function CoursePage() {
  const { header, lang } = await courseProfile()
  const lessons = [...lessonsOf(lang)].sort((a, b) => levelStep(a.level) - levelStep(b.level))
  const exams = examsOf(lang)
  return (
    <Page header={header} title={`Curso de ${languageName(lang).toLowerCase()}`}>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-8">
        <div className="min-w-0">
          {lessons.length === 0 && <p className="lf-panel">Todavía no hay curso para este idioma. Puedes leer textos y guardar palabras, o cambiar a francés, chino o inglés en <Link href="/profile" className="font-bold underline">Perfil</Link>.</p>}
          <CoursePath language={lang} lessons={lessons.map((u) => ({ id: u.id, title: u.title, level: u.level, levelText: levelLabel(u.level, lang), words: u.words.length, photo: unitPhoto(u.id, lang) }))} exams={unitExamsOf(lang).map((u) => ({ id: u.id, title: u.title, after: u.after! }))} />
        </div>
        <div className="flex flex-col gap-5 lg:sticky lg:top-6">
          <nav className="lf-panel flex flex-col gap-1" aria-label="Más del curso">
            {[['/level', 'Prueba de nivel', 'Para saber por dónde empezar'], ['/mistakes', 'Mis errores', null]].map(([href, name, detail]) => (
              <Link key={href} href={href!} className="flex items-center justify-between gap-3 rounded-xl py-2">
                <span><b className="block">{name}</b><span className="text-sm" style={{ color: 'var(--muted)' }}>{detail ?? <><MistakeCount language={lang} /> por corregir</>}</span></span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
          {exams.length > 0 && (
            <section className="rounded-[22px] p-5 text-white" style={{ background: 'var(--accent-strong)' }}>
              <h2 className="text-lg font-extrabold">Práctica con tiempo</h2>
              <p className="mb-3 text-sm">Lectura y escucha con el estilo de los exámenes. Es material propio, no oficial, y no da un puntaje de examen.</p>
              <ul className="flex flex-col gap-2">
                {exams.map((u) => (
                  <li key={u.id}>
                    <Link href={`/course/${u.id}`} className="lf-tap block rounded-2xl bg-white/10 px-4 py-3">
                      <b className="block">{u.title}</b>
                      <span className="text-sm">{levelLabel(u.level, lang)} · {u.minutes} min →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </Page>
  )
}
