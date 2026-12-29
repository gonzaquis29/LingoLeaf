import type { Metadata } from 'next'
import { Article } from '@/components/Public/Site'
import { ContactLink, Owner } from '@/components/Public/Owner'
import { SITE } from '@/lib/site'

export const metadata: Metadata = { title: 'Política de privacidad' }

export default function PrivacyPage() {
  return (
    <Article title="Política de privacidad" updated={SITE.updated}>
      <p>Aquí está qué datos guarda LingoLeaf, para qué y cómo controlarlos. Se rige por la Ley 29733 de Protección de Datos Personales del Perú y su reglamento.</p>
      <h2>Responsable</h2>
      <Owner />
      <h2>Qué guardamos</h2>
      <ul>
        <li><b>Tu cuenta:</b> correo, contraseña cifrada, idiomas elegidos y la fecha en que aceptaste los términos.</li>
        <li><b>Tu estudio:</b> palabras guardadas, repasos, lecciones y lecturas hechas, puntos, racha, respuestas falladas y lo que escribes en los ejercicios.</li>
        <li><b>Lo que agregas:</b> textos y portadas que subes.</li>
        <li><b>Errores técnicos:</b> si una pantalla falla, qué página fue, el mensaje del error, el tipo de navegador y tu cuenta si habías entrado.</li>
        <li><b>Reclamos:</b> los datos que escribes en el Libro de Reclamaciones.</li>
      </ul>
      <p>Las grabaciones de tu voz no salen de tu dispositivo: se borran al cambiar de ejercicio o cerrar la página.</p>
      <h2>Para qué</h2>
      <p>Para darte el servicio, guardar tu avance entre tus dispositivos, arreglar fallas y responderte. No vendemos tus datos, no ponemos publicidad y no usamos herramientas que te sigan por otras páginas.</p>
      <h2>Cookies y memoria del navegador</h2>
      <p>Usamos solo lo necesario: la cookie que mantiene tu sesión, una con tu zona horaria para contar bien tus días y una copia de tu avance en el navegador, que permite estudiar aunque se corte la conexión.</p>
      <h2>Con quién se comparten</h2>
      <ul>
        <li><b>Supabase</b> guarda la base de datos y maneja el acceso a las cuentas.</li>
        <li><b>Cloudflare</b> hace llegar las páginas a tu dispositivo.</li>
        <li><b>Wikimedia Commons, Internet Archive y YouTube</b> reciben la conexión de tu navegador cuando escuchas una grabación suya o abres un video.</li>
      </ul>
      <p>Estos servicios pueden tratar los datos fuera del Perú. Las voces sintéticas son las de tu navegador; algunos navegadores las generan en sus propios servidores.</p>
      <h2>Cuánto tiempo</h2>
      <p>Mientras tengas la cuenta. Si la borras, tus datos de estudio, textos, imágenes y reportes de error se eliminan en ese momento de la base activa; las copias de seguridad del proveedor se renuevan después de unos días. Los reclamos se conservan el tiempo que exige la ley.</p>
      <h2>Tus derechos</h2>
      <p>Puedes ver, corregir, descargar o borrar tus datos desde Perfil. También puedes pedirlo, u oponerte a un uso, escribiendo a <ContactLink />. Si no quedas conforme, puedes acudir a la Autoridad Nacional de Protección de Datos Personales.</p>
      <h2>Menores de edad</h2>
      <p>Si tienes menos de 18 años, usa LingoLeaf con el permiso de tu madre, padre o tutor. Si crees que un menor creó una cuenta sin permiso, avísanos y la borramos.</p>
    </Article>
  )
}
