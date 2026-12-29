import type { Metadata } from 'next'
import Link from 'next/link'
import { courseProfile } from '@/lib/courseProfile'
import { Page } from '@/components/Layout/Page'
import { Photo } from '@/components/Shared/Photo'
import { MistakeCount } from '@/components/Course/Mistakes'
import { REVIEW_PHOTO } from '@/lib/photos'
import { examsOf } from '@/lib/course'

export const metadata: Metadata = { title: 'Practicar' }

// Todo lo que sirve para practicar, en un solo sitio: el repaso pendiente arriba.
export default async function PracticeHub() {
  const { header, lang } = await courseProfile()
  const due = header.dueCount
  const cards = [
    { href: '/practice/cloze', name: 'Completar frases', detail: 'Tus palabras guardadas, en frases de verdad' },
    { href: '/game', name: 'Parejas', detail: 'Une palabra y significado contra el reloj' },
    { href: '/mistakes', name: 'Mis errores', detail: <><MistakeCount language={lang} /> por corregir</> },
    ...examsOf(lang).map((u) => ({ href: `/course/${u.id}`, name: u.title, detail: `${u.minutes} minutos con reloj` })),
  ]
  return (
    <Page header={header} title="Practicar">
      <section className="lf-hero min-h-[240px]">
        <Photo src={REVIEW_PHOTO[lang] ?? REVIEW_PHOTO.fr} eager sizes="(min-width: 1024px) 1200px, 100vw" />
        <div className="p-6 lg:p-9">
          <h2 className="text-2xl font-extrabold leading-tight">{due === 0 ? 'Repaso al día' : due === 1 ? '1 tarjeta para repasar' : `${due} tarjetas para repasar`}</h2>
          <Link href={due ? '/review' : '/course'} className="lf-btn lf-btn-lime lf-tap mt-3">{due ? 'Repasar ahora →' : 'Aprender palabras nuevas →'}</Link>
        </div>
      </section>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="lf-panel lf-card flex h-full items-center justify-between gap-3">
              <span><b className="block text-lg">{c.name}</b><span className="text-sm" style={{ color: 'var(--muted)' }}>{c.detail}</span></span>
              <span className="lf-round" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  )
}
