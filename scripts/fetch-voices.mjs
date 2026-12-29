// Baja de Tatoeba las frases de content/course/voces.txt y su grabación, solo si la licencia permite uso comercial.
//   node scripts/fetch-voices.mjs && node scripts/build-content.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const file = (name) => new URL(`../${name}`, import.meta.url)
const headers = { 'user-agent': 'LingoLeaf-content-fetch/1.0' }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const target = file('content/course/voices.json')
const before = new Map(existsSync(target) ? Object.values(JSON.parse(readFileSync(target, 'utf8'))).flat().map((s) => [s.id, s]) : [])
mkdirSync(file('public/audio'), { recursive: true })

const out = {}
let unit
for (const line of readFileSync(file('content/course/voces.txt'), 'utf8').split('\n')) {
  if (!line.trim() || line.startsWith('#')) continue
  if (!line.includes('|')) {
    unit = line.trim()
    out[unit] = []
    continue
  }
  const [id, translation] = line.split('|').map((x) => x.trim())
  const mp3 = `public/audio/${id}.mp3`
  let item = before.get(Number(id))
  if (!item || !existsSync(file(mp3))) {
    const data = await (await fetch(`https://tatoeba.org/en/api_v0/sentence/${id}`, { headers })).json()
    const audio = data.audios?.find((a) => /^(CC0|CC BY|CC BY-SA)( |$)/.test(a.license ?? ''))
    if (!audio) {
      console.log('sin voz utilizable', id)
      continue
    }
    const sound = await fetch(`https://tatoeba.org/audio/download/${audio.id}`, { headers })
    if (!sound.ok) {
      console.log('no se pudo bajar', id, sound.status)
      continue
    }
    writeFileSync(file(mp3), Buffer.from(await sound.arrayBuffer()))
    item = { id: Number(id), text: data.text, by: data.user?.username ?? '', voice: audio.author, license: audio.license }
    await sleep(1500)
  }
  out[unit].push({ ...item, translation, language: 'es', audio: `/audio/${id}.mp3` })
  writeFileSync(target, JSON.stringify(out, null, 1))
}
console.log('frases', Object.values(out).flat().length)
