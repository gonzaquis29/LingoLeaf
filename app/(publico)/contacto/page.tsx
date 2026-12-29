import type { Metadata } from 'next'
import Link from 'next/link'
import { Article } from '@/components/Public/Site'
import { Owner } from '@/components/Public/Owner'

export const metadata: Metadata = { title: 'Contacto' }

export default function ContactPage() {
  return (
    <Article title="Contacto">
      <Owner />
      <h2>Antes de escribir</h2>
      <ul>
        <li><b>No puedo entrar:</b> <Link href="/forgot">pide un enlace para cambiar tu contraseña</Link> y revisa también el correo no deseado.</li>
        <li><b>El audio no suena:</b> revisa el volumen y que tu dispositivo tenga voz instalada en ese idioma. La lección te avisa si falta.</li>
        <li><b>Quiero borrar mi cuenta o descargar mis datos:</b> está en Perfil, sin tener que pedirlo.</li>
        <li><b>Encontré un error en una lección:</b> cuéntanos el idioma, el título de la lección y la frase.</li>
      </ul>
      <p>Para dejar constancia formal de un reclamo o una queja usa el <Link href="/reclamaciones">Libro de Reclamaciones</Link>.</p>
    </Article>
  )
}
