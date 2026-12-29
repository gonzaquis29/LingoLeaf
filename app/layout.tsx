import type { Metadata, Viewport } from 'next'
import { Figtree } from 'next/font/google'
import { RegisterServiceWorker } from '@/components/RegisterServiceWorker'
import { SITE } from '@/lib/site'
import './globals.css'

const figtree = Figtree({ variable: '--font-figtree', subsets: ['latin'] })
const description = 'Aprende francés, chino o inglés desde el español con lecciones, lecturas que puedes tocar y repaso de tus palabras.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'LingoLeaf: idiomas para hispanohablantes', template: '%s · LingoLeaf' },
  description,
  manifest: '/manifest.json',
  openGraph: { title: 'LingoLeaf', description, locale: 'es_PE', type: 'website', siteName: 'LingoLeaf', images: ['/portada.jpg'] },
}
export const viewport: Viewport = { themeColor: '#0e5a45' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${figtree.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <RegisterServiceWorker />
      </body>
    </html>
  )
}
