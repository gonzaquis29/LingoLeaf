// Introducciones de artículos de la Wikipedia en francés (CC BY-SA 4.0), como lecturas reales.
//   node scripts/fetch-wiki.mjs && node scripts/build-content.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const PAGES = { 'fr-2': 'Nom de famille', 'fr-4': 'Heure', 'fr-5': 'Fromage', 'fr-6': 'Appartement', 'fr-8': 'Lyon', 'fr-9': 'Marché', 'fr-10': 'Printemps', 'fr-11': 'Week-end' }
const target = new URL('../content/course/wiki.json', import.meta.url)
const out = existsSync(target) ? JSON.parse(readFileSync(target, 'utf8')) : {}
for (const [unit, title] of Object.entries(PAGES)) {
  if (out[unit]) continue
  const params = new URLSearchParams({ format: 'json', action: 'query', prop: 'extracts|info', inprop: 'url', exintro: '1', explaintext: '1', redirects: '1', titles: title })
  let res
  for (let attempt = 1; attempt <= 2; attempt++) {
    res = await fetch(`https://fr.wikipedia.org/w/api.php?${params}`, { headers: { 'user-agent': 'LingoLeaf-content-fetch/1.0 (personal study app)' } })
    if (res.ok) break
    await new Promise((r) => setTimeout(r, 15000 * attempt))
  }
  if (!res.ok) { console.log('sin respuesta', title); continue }
  const page = Object.values((await res.json()).query.pages)[0]
  // Primeros párrafos, hasta unas 180 palabras.
  let text = ''
  for (const paragraph of (page.extract ?? '').split('\n').filter((p) => p.trim().length > 40)) {
    if (text && (text + paragraph).split(/\s+/).length > 180) break
    text += (text ? '\n' : '') + paragraph.trim()
  }
  if (text) out[unit] = { title: page.title, text, url: page.fullurl }
  writeFileSync(target, JSON.stringify(out, null, 1))
  console.log(unit, page.title, text.split(/\s+/).length)
  await new Promise((r) => setTimeout(r, 20000))
}
