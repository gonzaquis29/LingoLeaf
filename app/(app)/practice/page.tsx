import type { Metadata } from 'next'
import Link from 'next/link'
import { courseProfile } from '@/lib/courseProfile'
import { Page } from '@/components/Layout/Page'
import { Photo } from '@/components/Shared/Photo'
import { MistakeCount } from '@/components/Course/Mistakes'
import { REVIEW_PHOTO, unitPhoto } from '@/lib/photos'
import { examsOf, lessonsOf } from '@/lib/course'

export const metadata: Metadata = { title: 'Practicar' }

// Todo lo que sirve para practicar, en un solo sitio: el repaso pendiente arriba.
export default async function PracticeHub() {
  const { header, lang } = await courseProfile()
  const due = header.dueCount
  const photos = lessonsOf(lang).slice(4)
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
        {cards.map((c, n) => (
          <li key={c.href}>
            <Link href={c.href} className="lf-panel lf-card flex h-full items-center gap-4 !p-0 sm:flex-col sm:items-stretch sm:gap-0">
              <Photo src={unitPhoto(photos[n % photos.length]?.id ?? '', lang)} sizes="(min-width: 640px) 400px, 100px" className="h-[96px] w-[100px] shrink-0 rounded-l-[21px] object-cover sm:h-[150px] sm:w-full sm:rounded-b-none sm:rounded-t-[21px]" />
              <span className="flex-1 pr-4 sm:p-5"><b className="block text-lg">{c.name}</b><span className="text-sm" style={{ color: 'var(--muted)' }}>{c.detail}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  )
}
