import type { Metadata } from 'next'
import Link from 'next/link'
import { Article } from '@/components/Public/Site'
import { ForgetDevice } from '@/components/Public/ForgetDevice'

export const metadata: Metadata = { title: 'Cuenta borrada', robots: { index: false } }

export default function GoodbyePage() {
  return (
    <Article title="Tu cuenta se borró">
      <p>Eliminamos tu perfil, tus palabras, tus textos y tus avances, también la copia que había en este navegador. Gracias por estudiar con LingoLeaf.</p>
      <p><Link href="/">Volver al inicio</Link></p>
      <ForgetDevice />
    </Article>
  )
}
