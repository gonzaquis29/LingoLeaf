import Link from 'next/link'
import { courseProfile } from '@/lib/courseProfile'
import { Header } from '@/components/Layout/Header'
import { MistakeCount } from '@/components/Course/Mistakes'
import { REVIEW_PHOTO } from '@/lib/photos'

// Todo lo que sirve para practicar, en un solo sitio: el repaso pendiente arriba.
export default async function PracticeHub() {
  const { header } = await courseProfile()
  const due = header.dueCount
  const others = [
    ['/practice/cloze', 'Completar frases', 'Con tus palabras guardadas, en frases de las lecturas'],
    ['/game', 'Parejas', 'Une palabra y significado contra el reloj'],
  ]
  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-4 pb-24 pt-5 lg:max-w-[960px] lg:px-8 lg:pt-7">
        <h1 className="mb-4 text-[30px] font-extrabold">Practicar</h1>
        <section className="lf-hero min-h-[220px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={REVIEW_PHOTO[header.activeLang as keyof typeof REVIEW_PHOTO] ?? REVIEW_PHOTO.fr} alt="" />
          <div className="p-6">
            <h2 className="text-[28px] font-extrabold leading-tight">{due === 0 ? 'Repaso al día' : due === 1 ? '1 tarjeta para repasar' : `${due} tarjetas para repasar`}</h2>
            <Link href={due ? '/review' : '/course'} className="lf-btn lf-btn-lime lf-tap mt-3">{due ? 'Repasar ahora →' : 'Aprender palabras nuevas →'}</Link>
          </div>
        </section>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {others.map(([href, name, detail]) => (
            <li key={href}>
              <Link href={href} className="lf-panel lf-card block h-full">
                <b className="block text-[17px]">{name}</b>
                <span className="text-sm" style={{ color: 'var(--muted)' }}>{detail}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/mistakes" className="lf-panel lf-card block h-full">
              <b className="block text-[17px]">Mis errores</b>
              <span className="text-sm" style={{ color: 'var(--muted)' }}><MistakeCount language={header.activeLang} /> por corregir</span>
            </Link>
          </li>
        </ul>
      </main>
    </>
  )
}
