import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/muestra', '/register', '/login', '/terminos', '/privacidad', '/reembolsos', '/contacto', '/creditos', '/reclamaciones'].map((path) => ({ url: SITE.url + path }))
}
