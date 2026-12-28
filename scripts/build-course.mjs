// Trae oraciones reales de Tatoeba (con audio y traducción al español) para cada unidad del curso.
//   node scripts/build-course.mjs  →  content/course/sentences.json
// Texto: CC BY 2.0 FR. Cada audio conserva su autor y su licencia.
import { writeFileSync } from 'node:fs'

const UNITS = {
  'fr-0': ['bonjour', '"au revoir"', 'merci', '"s\'il vous plaît"'],
  'fr-1': ['"je m\'appelle"', '"je suis"', '"tu es"', '"j\'ai" ans', '"comment vas-tu"'],
  'fr-2': ['"il y a"', 'maison', 'chambre', 'table', 'appartement'],
  'fr-3': ['"je voudrais"', 'combien', 'pain', 'eau', 'café'],
  'fr-4': ['"je me lève"', '"quelle heure"', 'travaille', '"le matin"', '"je vais"'],
  'zh-0': ['你好', '谢谢', '再见', '对不起'],
  'zh-1': ['我叫', '我是', '名字', '中国人', '学生'],
  'zh-2': ['爸爸', '妈妈', '我家', '朋友', '房间'],
  'zh-3': ['几点', '今天', '明天', '工作', '学习'],
  'zh-4': ['多少钱', '我想', '我要', '喝', '吃'],
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const seen = new Set()
const out = {}
for (const [unit, queries] of Object.entries(UNITS)) {
  const zh = unit.startsWith('zh')
  out[unit] = []
  for (const q of queries) {
    const params = new URLSearchParams({ lang: zh ? 'cmn' : 'fra', q, has_audio: 'yes', is_orphan: 'no', is_unapproved: 'no', sort: 'relevance', 'trans:lang': 'spa', 'showtrans:lang': 'spa', include: 'audios', limit: '60' })
    const res = await fetch(`https://api.tatoeba.org/unstable/sentences?${params}`, { headers: { 'user-agent': 'LingoLeaf-local/1.0' } })
    if (!res.ok) throw new Error(`${res.status} ${q}`)
    const found = (await res.json()).data
      .filter((s) => s.audios?.some((a) => a.license) && (!zh || s.script === 'Hans'))
      .filter((s) => (zh ? [...s.text].length <= 12 : s.text.split(/\s+/).length <= 7))
      .sort((a, b) => a.text.length - b.text.length)
    let taken = 0
    for (const s of found) {
      const key = s.text.toLowerCase().replace(/[\s\p{P}]/gu, '')
      if (seen.has(key) || key.length < 2) continue
      const translations = (Array.isArray(s.translations) ? s.translations.flat() : []).filter((t) => t.lang === 'spa')
      const es = translations.find((t) => t.is_direct) ?? translations[0]
      if (!es) continue
      seen.add(key)
      const audio = s.audios.find((a) => a.license)
      out[unit].push({ id: s.id, text: s.text, es: es.text, by: s.owner, direct: es.is_direct, audio: audio.download_url, voice: audio.author, license: audio.license })
      if (++taken === 7) break
    }
    await sleep(1200)
  }
  console.log(unit, out[unit].length)
}
writeFileSync('content/course/sentences.json', JSON.stringify(out, null, 1))
