import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { lessonsOf } from '@/lib/course'
import { HERO, unitPhoto } from '@/lib/photos'
import { OFFERED, languageName, levelLabel } from '@/lib/languages'
import { Photo } from '@/components/Shared/Photo'
import { TryIt } from '@/components/Public/TryIt'
import { SiteFooter, SiteHeader } from '@/components/Public/Site'

const HOW = [
  { img: 'leccion', title: 'Una lección, varias formas de aprenderla', text: 'Pocas palabras a la vez, un diálogo, la gramática en español, escuchar, hablar y escribir. Al final, preguntas: lo que fallas vuelve hasta que sale.' },
  { img: 'lectura', title: 'Lee tocando lo que no sabes', text: 'Toca una palabra y verás qué significa y cómo suena. Guárdala, o trae un texto tuyo y léelo igual.' },
  { img: 'repaso', title: 'Repasa justo antes de olvidar', text: 'Cada palabra vuelve cuando le toca: primero leyéndola, luego escribiéndola y después de oído. La gramática también vuelve.' },
]
const FAQ = [
  ['¿Desde qué nivel puedo empezar?', 'Desde cero. Si ya sabes algo, una prueba corta te dice en qué lección conviene empezar.'],
  ['¿Las voces son de personas?', 'Las fábulas, muchas palabras y parte de las frases son grabaciones de personas. Lo demás usa la voz de tu dispositivo, y siempre te decimos cuál estás oyendo.'],
  ['¿Sirve para dar un examen oficial?', 'Tiene prácticas con el estilo del DELF, el TOEFL, el IELTS y el HSK, con tiempo y puntaje. Son material propio: no son exámenes oficiales ni dan certificado.'],
  ['¿Funciona en el celular?', 'Sí, en el navegador, sin instalar nada. También puedes agregarlo a tu pantalla de inicio, y si se corta la conexión tu avance se guarda y se envía después.'],
  ['¿Puedo irme cuando quiera?', 'Sí. Desde tu perfil descargas tus datos y borras la cuenta, sin pedirle permiso a nadie.'],
]

export default async function Home() {
  if (await getUserId(await createClient())) redirect('/today')
  const unit = lessonsOf('fr').slice(0, 6)
  return (
    <>
      <SiteHeader><Link href="/muestra" className="hidden px-2 py-2 sm:block">Probar una lección</Link></SiteHeader>
      <main id="contenido" className="flex-1">
        <section className="relative isolate overflow-hidden" style={{ background: 'var(--accent-strong)' }}>
          <Photo src={unitPhoto('fr-0', 'fr')} eager alt="" sizes="100vw" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
          <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-8 lg:py-20">
            <div className="text-white">
              <h1 className="text-3xl font-extrabold leading-[1.1] lg:text-[3.4rem]">Aprende francés hasta poder usarlo, explicado en español</h1>
              <p className="mt-5 max-w-[50ch] text-lg">Lecciones cortas en las que lees, escuchas, hablas y escribes. No pasas a la siguiente hasta que sabes la anterior, y lo aprendido vuelve antes de que se te olvide.</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/muestra" className="lf-btn lf-btn-lime">Hacer la primera lección</Link>
                <Link href="/register" className="px-3 py-3 font-bold underline">Crear cuenta</Link>
              </div>
              <p className="mt-3 text-sm">Para probar no hace falta cuenta. También hay chino e inglés.</p>
            </div>
            <TryIt />
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-4 py-12 lg:px-8 lg:py-20">
          <h2 className="text-2xl font-extrabold">Tu primera unidad: conocer a alguien</h2>
          <p className="mt-2 max-w-[60ch] text-lg" style={{ color: 'var(--muted)' }}>Ana llega a Lyon y no conoce a nadie. En seis lecciones y un examen, tú también podrás:</p>
          <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {unit.map((u, n) => (
              <li key={u.id} className="lf-panel overflow-hidden !p-0">
                <Photo src={unitPhoto(u.id, 'fr')} sizes="(min-width: 1024px) 380px, 100vw" className="h-36 w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-lg font-extrabold">{n + 1}. {u.title}</h3>
                  <ul className="mt-2 flex flex-col gap-1.5 text-base">{u.can?.map((c) => <li key={c} className="flex gap-2"><span aria-hidden="true" style={{ color: 'var(--accent)' }}>✓</span>{c}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
          <Link href="/muestra" className="lf-btn mt-7">Empezar por la primera</Link>
        </section>

        <section className="py-12 lg:py-20" style={{ background: 'var(--accent-soft)' }}>
          <div className="mx-auto max-w-[1200px] px-4 lg:px-8">
            <h2 className="text-2xl font-extrabold">Así se estudia</h2>
            <div className="mt-8 flex flex-col gap-12 lg:gap-20">
              {HOW.map((x, i) => (
                <div key={x.img} className={`grid items-center gap-5 lg:gap-12 ${i % 2 ? 'lg:grid-cols-[1.5fr_1fr]' : 'lg:grid-cols-[1fr_1.5fr]'}`}>
                  <div className={i % 2 ? 'lg:order-2' : ''}>
                    <h3 className="text-xl font-extrabold">{x.title}</h3>
                    <p className="mt-2 max-w-[46ch] text-lg" style={{ color: 'var(--muted)' }}>{x.text}</p>
                  </div>
                  <picture>
                    <source media="(max-width: 767px)" srcSet={`/portada/${x.img}-m.webp`} width={780} height={1000} />
                    <img src={`/portada/${x.img}.webp`} alt={`Pantalla de LingoLeaf: ${x.title.toLowerCase()}`} width={1280} height={800} loading="lazy" className="mx-auto h-auto w-full max-w-[340px] rounded-2xl border md:max-w-none" style={{ borderColor: 'var(--line)' }} />
                  </picture>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-4 py-12 lg:px-8 lg:py-20">
          <h2 className="text-2xl font-extrabold">Lo que hay hoy</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {OFFERED.map((code) => {
              const units = lessonsOf(code)
              return (
                <div key={code} className="lf-panel overflow-hidden !p-0">
                  <Photo src={HERO[code] ?? HERO.fr} sizes="(min-width: 640px) 380px, 100vw" className="h-40 w-full object-cover" />
                  <div className="p-5">
                    <h3 className="text-xl font-extrabold">{languageName(code, 'es')}</h3>
                    <p className="mt-1" style={{ color: 'var(--muted)' }}>{units.length} lecciones, de {levelLabel(units[0].level, code)} a {levelLabel(units[units.length - 1].level, code)}.</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="mx-auto max-w-[800px] px-4 pb-16 lg:pb-24">
          <h2 className="text-2xl font-extrabold">Preguntas frecuentes</h2>
          <div className="mt-5">
            {FAQ.map(([q, a]) => (
              <details key={q} className="border-b py-1" style={{ borderColor: 'var(--line)' }}>
                <summary className="py-3 text-lg font-bold">{q}</summary>
                <p className="pb-4" style={{ color: 'var(--muted)' }}>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
