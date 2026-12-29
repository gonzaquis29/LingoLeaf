import type { Metadata } from 'next'
import Link from 'next/link'
import { Article } from '@/components/Public/Site'
import { ContactLink, Owner } from '@/components/Public/Owner'
import { SITE } from '@/lib/site'

export const metadata: Metadata = { title: 'Términos y condiciones' }

export default function TermsPage() {
  return (
    <Article title="Términos y condiciones" updated={SITE.updated}>
      <h2>Quién ofrece LingoLeaf</h2>
      <Owner />
      <h2>Qué es</h2>
      <p>LingoLeaf es un servicio web para estudiar idiomas desde el español: lecciones, lecturas, ejercicios y repaso de palabras. No es un instituto ni una entidad examinadora, y no entrega certificados. Las prácticas «estilo» DELF, DALF, TOEFL, IELTS o HSK son material propio; esas marcas pertenecen a sus titulares, que no participan en LingoLeaf ni lo avalan.</p>
      <h2>Tu cuenta</h2>
      <p>Necesitas un correo propio y una contraseña que solo tú conozcas. Si eres menor de 18 años, tu madre, padre o tutor debe autorizar que uses el servicio. Lo que se haga desde tu cuenta se considera hecho por ti, así que avísanos si crees que alguien más entró.</p>
      <h2>Los textos que agregas</h2>
      <p>Los textos e imágenes que subes siguen siendo tuyos y solo tú los ves. Agrega solo material que tengas derecho a usar para tu estudio. Podemos retirar contenido ilegal o que dañe a otras personas.</p>
      <h2>Uso correcto</h2>
      <p>No está permitido copiar en masa el curso, revenderlo, entrar a cuentas ajenas, saturar el servicio ni saltarse sus límites. Podemos suspender una cuenta que lo haga, avisando antes cuando sea posible.</p>
      <h2>El contenido del curso</h2>
      <p>Las lecciones, preguntas y lecturas propias de LingoLeaf están protegidas por derechos de autor. Los diccionarios, grabaciones, textos y fotos de terceros conservan sus licencias, que están en <Link href="/creditos">Créditos</Link>.</p>
      <h2>Precio y pagos</h2>
      <p>Hoy LingoLeaf no cobra. Si se ofrece un plan de pago, antes de comprar verás el precio total, qué incluye, cada cuánto se renueva y cómo cancelarlo. Nadie pasa a pagar sin aceptarlo de forma expresa. Mira también <Link href="/reembolsos">Reembolsos</Link>.</p>
      <h2>Disponibilidad y errores</h2>
      <p>Trabajamos para que el servicio funcione siempre, pero puede haber cortes o errores en una explicación o traducción. Corregimos los que nos cuentas. Nada de esto limita los derechos que la ley te da como consumidor.</p>
      <h2>Dejar LingoLeaf</h2>
      <p>Puedes descargar tus datos y borrar tu cuenta cuando quieras desde Perfil.</p>
      <h2>Cambios y ley aplicable</h2>
      <p>Si cambiamos estos términos en algo importante, te lo diremos en la aplicación antes de que se aplique. Rige la ley peruana, incluido el Código de Protección y Defensa del Consumidor. Para dudas, escribe a <ContactLink />; para reclamos está el <Link href="/reclamaciones">Libro de Reclamaciones</Link>.</p>
    </Article>
  )
}
