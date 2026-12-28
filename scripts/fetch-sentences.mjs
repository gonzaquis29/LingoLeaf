// Frases reales de Tatoeba (con grabación de una persona y licencia declarada) para cada lección.
//   node scripts/build-content.mjs && node scripts/fetch-sentences.mjs && node scripts/build-content.mjs
// Texto: CC BY 2.0 FR. Cada audio conserva su autor y su licencia.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const file = (name) => new URL(`../content/course/${name}`, import.meta.url)
const course = JSON.parse(readFileSync(file('course.json'), 'utf8'))
const out = existsSync(file('sentences.json')) ? JSON.parse(readFileSync(file('sentences.json'), 'utf8')) : {}
const LANG = { fr: 'fra', zh: 'cmn', en: 'eng' }
const UNSUITABLE = /\b(kill|die|died|dead|suicid|sex|rape|drug|gun|knife|murder|hate|stupid|idiot|damn|hell|naked|drunk|tuer|mort|mourir|arme|armé|drogue|viol|nu|nue|ivre|déteste|con|merde|putain)\w*|[死杀杀枪毒性恨醉蠢]/i
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const seen = new Set()

// La búsqueda no dice la licencia de cada grabación: está en la página de cada hablante.
const licenses = new Map()
async function licenseOf(author) {
  if (!licenses.has(author)) {
    const res = await fetch(`https://tatoeba.org/en/audio/of/${encodeURIComponent(author)}`, { headers: { 'user-agent': 'LingoLeaf-content-fetch/1.0' } })
    if (!res.ok) return null
    const match = (await res.text()).match(/are licensed under the[\s\S]{0,200}?(CC[ -](?:BY|0)[^<\n]*?)(?:<\/a>)?\s*license/i)
    licenses.set(author, match ? match[1].trim() : null)
    console.log('hablante', author, licenses.get(author))
    await sleep(700)
  }
  return licenses.get(author)
}

async function search(language, query, to) {
  const params = new URLSearchParams({ from: LANG[language], to, query: language === 'zh' ? query : `=${query}`, has_audio: 'yes', orphans: 'no', unapproved: 'no', sort: 'relevance', trans_filter: 'limit', trans_to: to })
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(`https://tatoeba.org/en/api_v0/search?${params}`, { headers: { 'user-agent': 'LingoLeaf-content-fetch/1.0' } })
    if (res.ok) return (await res.json()).results
    await sleep(5000 * (attempt + 1))
  }
  console.log('sin respuesta', language, query)
  return []
}

for (const unit of course.filter((u) => !u.minutes && u.words.length)) {
  if (out[unit.id]) continue
  const found = []
  for (const [word] of unit.words) {
    if (found.length >= 8) break
    for (const to of ['spa', 'eng']) {
      if (to === 'eng' && unit.language !== 'zh') break
      const results = await search(unit.language, word, to)
      await sleep(700)
      const fits = results
        .filter((s) => (unit.language === 'zh' ? [...s.text].length >= 4 && [...s.text].length <= 18 && s.script !== 'Hant' : s.text.split(/\s+/).length >= 3 && s.text.split(/\s+/).length <= (/^[BC]/.test(unit.level) ? 16 : 9)))
        .filter((s) => !UNSUITABLE.test(s.text) && !seen.has(s.id))
      let pick, audio
      for (const s of fits) {
        if (!s.translations.flat().some((t) => t.lang === to)) continue
        for (const a of s.audios ?? []) {
          if (a.author && (await licenseOf(a.author))) {
            pick = s
            audio = { ...a, license: await licenseOf(a.author) }
            break
          }
        }
        if (pick) break
      }
      if (!pick) continue
      const translations = pick.translations.flat().filter((t) => t.lang === to)
      seen.add(pick.id)
      found.push({
        id: pick.id,
        text: pick.text,
        translation: (translations.find((t) => t.isDirect) ?? translations[0]).text,
        language: to === 'spa' ? 'es' : 'en',
        by: pick.user?.username ?? '',
        audio: `https://tatoeba.org/audio/download/${audio.id}`,
        voice: audio.author,
        license: audio.license,
      })
      break
    }
  }
  out[unit.id] = found
  writeFileSync(file('sentences.json'), JSON.stringify(out, null, 1))
  console.log(unit.id, found.length)
}
