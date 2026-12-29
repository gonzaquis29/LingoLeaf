// Quién vende y cómo contactarlo. Se configura con variables de entorno (docs/PUBLICAR.md) para no escribir
// datos personales en el código. Mientras falten, las páginas legales dicen que están pendientes.
const clean = (value?: string) => value?.trim() || undefined

export const SITE = {
  name: 'LingoLeaf',
  url: clean(process.env.NEXT_PUBLIC_SITE_URL) ?? 'http://localhost:3000',
  owner: clean(process.env.LEGAL_OWNER),
  ruc: clean(process.env.LEGAL_RUC),
  address: clean(process.env.LEGAL_ADDRESS),
  email: clean(process.env.CONTACT_EMAIL),
  updated: '29 de diciembre de 2026',
}
export const legalReady = () => !!(SITE.owner && SITE.ruc && SITE.address && SITE.email)
