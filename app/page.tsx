import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'
import { lessonsOf } from '@/lib/course'
import { HERO, unitPhoto } from '@/lib/photos'
import { OFFERED, languageName, levelLabel } from '@/lib/languages'
import { Photo } from '@/components/Shared/Photo'
import { SiteFooter, SiteHeader } from '@/components/Public/Site'

const HOW = [
  { img: 'leccion', title: 'Una lección, varias formas de aprenderla', text: 'Palabras, diálogo, gramática explicada en español, escucha, hablar y escribir. Al final, un repaso de todo.' },
  { img: 'lectura', title: 'Lee tocando lo que no sabes', text: 'Toca una palabra y verás qué significa y cómo suena. Guárdala, o trae un texto tuyo y léelo igual.' },
  { img: 'repaso', title: 'Repasa justo antes de olvidar', text: 'Cada palabra vuelve cuando le toca, según cuánto te costó la última vez.' },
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
  const sample = lessonsOf('fr').slice(1, 7)
  return (
    <>
      <SiteHeader><Link href="/muestra" className="hidden px-2 py-2 sm:block">Probar una lección</Link></SiteHeader>
      <main id="contenido" className="flex-1">
        <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:py-16">
          <div>
            <h1 className="text-3xl font-extrabold leading-[1.1] lg:text-[3.5rem]">Aprende un idioma entendiendo lo que lees y lo que oyes</h1>
            <p className="mt-5 max-w-[52ch] text-lg" style={{ color: 'var(--muted)' }}>Francés, chino e inglés, explicados en español. Con lecciones que empiezan desde cero, lecturas en las que puedes tocar cada palabra y un repaso que recuerda por ti.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/muestra" className="lf-btn">Probar una lección ahora</Link>
              <Link href="/register" className="lf-btn lf-btn-soft">Crear cuenta</Link>
            </div>
            <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>Para probar no hace falta cuenta.</p>
          </div>
          <Photo src={unitPhoto('fr-0', 'fr')} eager alt="Una tienda de barrio en Francia" sizes="(min-width: 1024px) 560px, 100vw" className="h-[280px] w-full rounded-[28px] object-cover lg:h-[480px]" />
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
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/portada/${x.img}.webp`} alt={`Pantalla de LingoLeaf: ${x.title.toLowerCase()}`} width={1280} height={800} loading="lazy" className="h-auto w-full rounded-2xl border" style={{ borderColor: 'var(--line)' }} />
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
                    <p className="mt-1" style={{ color: 'var(--muted)' }}>{units.length} lecciones, de {levelLabel(units[0].level, code)} a {levelLabel(units[units.length - 1].level, code)}, con {units.reduce((n, u) => n + u.words.length, 0)} palabras.</p>
                  </div>
                </div>
              )
            })}
          </div>
          <h3 className="mt-12 text-xl font-extrabold">Tus primeras lecciones de francés</h3>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {sample.map((u) => (
              <li key={u.id} className="flex items-center gap-4 border-b py-3" style={{ borderColor: 'var(--line)' }}>
                <Photo src={unitPhoto(u.id, 'fr')} sizes="64px" className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
                <span><b className="block">{u.title}</b><span className="text-sm" style={{ color: 'var(--muted)' }}>{u.intro}</span></span>
              </li>
            ))}
          </ul>
          <Link href="/muestra" className="lf-btn mt-7">Probar la primera</Link>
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
