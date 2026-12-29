import type { Metadata } from 'next'
import Link from 'next/link'
import { COURSE } from '@/lib/course'
import { PHOTO_IDS, photoPage } from '@/lib/photos'
import { Article } from '@/components/Public/Site'

export const metadata: Metadata = { title: 'Créditos y licencias' }
export const dynamic = 'force-static'

const A = ({ href, children }: { href: string; children: string }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>

export default function CreditsPage() {
  const voices = [...new Map(COURSE.flatMap((u) => u.real ?? []).map((v) => [`${v.voice}|${v.license}`, v])).values()]
  return (
    <Article title="Créditos y licencias">
      <p>LingoLeaf existe también gracias a personas que comparten su trabajo con licencias libres. Estas son.</p>
      <h2>Diccionarios</h2>
      <ul>
        <li>Francés, alemán e inglés a español: <A href="https://freedict.org">FreeDict</A>, basado en WikDict y Wiktionary, con licencia Creative Commons Atribución-CompartirIgual. Corregimos y completamos algunas entradas; esos cambios llevan la misma licencia.</li>
        <li>Chino: <A href="https://cc-cedict.org">CC-CEDICT</A>, publicado por MDBG, <A href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</A>. Traducimos al español algunas entradas; esos cambios llevan la misma licencia.</li>
        <li>Formas de las palabras: <A href="https://github.com/michmech/lemmatization-lists">Lemmatization Lists</A> de Michal Měchura, <A href="https://opendatacommons.org/licenses/odbl/">ODbL</A>.</li>
      </ul>
      <h2>Voces de personas</h2>
      <ul>
        <li>Palabras sueltas: grabaciones de <A href="https://lingualibre.org">Lingua Libre</A> en Wikimedia Commons. El botón ⓘ junto a cada audio dice quién habla y con qué licencia.</li>
        <li>Fábulas y cuentos: grabaciones de dominio público de <A href="https://librivox.org">LibriVox</A>.</li>
        <li>
          Frases de las lecciones: <A href="https://tatoeba.org">Tatoeba</A>, textos con licencia <A href="https://creativecommons.org/licenses/by/2.0/fr/">CC BY 2.0 FR</A>.
          {voices.length > 0 && <> Voces: {voices.map((v, i) => <span key={v.voice + v.license}>{i > 0 && ', '}<A href={`https://tatoeba.org/es/audio/of/${encodeURIComponent(v.voice)}`}>{v.voice}</A> ({v.license})</span>)}.</>}
        </li>
      </ul>
      <h2>Textos</h2>
      <p>Las fábulas de La Fontaine y otros clásicos son de dominio público y vienen de <A href="https://fr.wikisource.org">Wikisource</A>. Las demás lecturas y lecciones son propias de LingoLeaf.</p>
      <h2>Fotos</h2>
      <p>De <A href="https://www.pexels.com/es-es/license/">Pexels</A>: {PHOTO_IDS.map((id, i) => <span key={id}>{i > 0 && ', '}<A href={photoPage(id)}>{String(id)}</A></span>)}.</p>
      <h2>Programas</h2>
      <p>Usa, entre otros, <A href="https://nextjs.org">Next.js</A>, <A href="https://react.dev">React</A>, <A href="https://github.com/open-spaced-repetition/ts-fsrs">ts-fsrs</A> y <A href="https://github.com/mozilla/readability">Readability</A>, con sus licencias de código abierto.</p>
      <p>¿Eres autor de algo que aparece aquí y quieres corregir el crédito? <Link href="/contacto">Escríbenos</Link>.</p>
    </Article>
  )
}
