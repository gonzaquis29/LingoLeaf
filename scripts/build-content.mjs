// Convierte content/course/*.txt en content/course/course.json.  Uso: node scripts/build-content.mjs
// Formato: "# título | nivel[ | u]" (o "# título | idioma | nivel | minutos" en exámenes), "> intro",
// "== gramática", "- ejemplo | traducción", "? pregunta | *correcta | otra", "W palabra=significado; …",
// "D diálogo" + "Nombre: frase | traducción", "R lectura" + texto, "L escucha" + "Nombre: frase", "q pregunta | …".
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const read = (name) => readFileSync(new URL(`../content/course/${name}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n')

function question(text, where) {
  const [prompt, ...options] = text.split(' | ')
  const correct = options.findIndex((o) => o.startsWith('*'))
  if (correct < 0 || options.length < 3) throw new Error(`Pregunta mal escrita en ${where}: ${text}`)
  return { question: prompt, options: options.map((o) => o.replace(/^\*/, '')), correct_index: correct }
}

function parse(source, onHeader) {
  const out = []
  let unit, block
  for (const line of source.split('\n')) {
    if (!line.trim()) continue
    const rest = line.slice(line.indexOf(' ') + 1).trim()
    if (line.startsWith('# ')) {
      unit = { ...onHeader(rest.split(' | '), out.length), intro: '', grammar: [], words: [], sections: [] }
      block = undefined
      out.push(unit)
    } else if (line.startsWith('> ')) unit.intro = rest
    else if (line.startsWith('== ')) unit.grammar.push((block = { kind: 'grammar', title: rest, body: '', examples: [], questions: [] }))
    else if (line.startsWith('- ')) block.examples.push(rest.split(' | '))
    else if (line.startsWith('? ')) block.questions.push(question(rest, unit.title))
    else if (line.startsWith('W ')) unit.words = [...unit.words, ...rest.split('; ').map((pair) => pair.split('='))]
    else if (/^[DRL] /.test(line)) {
      const kind = { D: 'dialogue', R: 'reading', L: 'listening' }[line[0]]
      unit.sections.push((block = { kind, title: rest, text: '', lines: [], questions: [] }))
    } else if (line.startsWith('q ')) block.questions.push(question(rest, unit.title))
    else if (block.kind === 'grammar') block.body += line
    else if (block.kind === 'reading') block.text += (block.text ? '\n' : '') + line
    else {
      const at = line.search(/[:：]/)
      const [said, translation] = line.slice(at + 1).trim().split(' | ')
      block.lines.push([line.slice(0, at), said, translation ?? ''])
    }
  }
  return out
}

const units = ['fr', 'zh', 'en'].flatMap((language) =>
  parse(read(`${language}.txt`), ([title, level], n) => ({ id: `${language}-${n}`, language, title, level }))
)
// Ampliaciones (<idioma>-extra.txt): mismo formato; el "# título" dice a qué lección se suman.
for (const language of ['fr', 'zh']) {
  for (const extra of parse(read(`${language}-extra.txt`), ([title]) => ({ language, title }))) {
    const unit = units.find((u) => u.language === language && u.title === extra.title)
    if (!unit) throw new Error(`Ampliación sin lección: ${extra.title}`)
    unit.grammar.push(...extra.grammar)
    unit.words.push(...extra.words)
    unit.sections.push(...extra.sections)
  }
}

// Material real descargado: frases de Tatoeba (fetch-sentences.mjs) y Wikipedia (fetch-wiki.mjs).
const optional = (name) => (existsSync(new URL(`../content/course/${name}`, import.meta.url)) ? JSON.parse(read(name)) : {})
const sentences = optional('sentences.json')
const wiki = optional('wiki.json')
for (const unit of units) {
  if (sentences[unit.id]?.length) unit.real = sentences[unit.id]
  const page = wiki[unit.id]
  if (page) unit.sections.push({ kind: 'reading', title: page.title, text: page.text, source: page.url, lines: [], questions: [] })
}
const exams = parse(read('exams.txt'), ([title, language, level, minutes], n) => ({ id: `examen-${n}`, language, title, level, minutes: Number(minutes) }))
writeFileSync(new URL('../content/course/course.json', import.meta.url), JSON.stringify([...units, ...exams]))

const count = (list, f) => list.reduce((sum, u) => sum + f(u), 0)
for (const language of ['fr', 'zh', 'en']) {
  const u = units.filter((x) => x.language === language)
  const e = exams.filter((x) => x.language === language)
  const sections = [...u, ...e].flatMap((x) => x.sections)
  console.log(language, {
    lecciones: u.length,
    gramatica: count(u, (x) => x.grammar.length),
    palabras: count(u, (x) => x.words.length),
    dialogos: sections.filter((s) => s.kind === 'dialogue').length,
    lecturas: sections.filter((s) => s.kind === 'reading').length,
    escuchas: sections.filter((s) => s.kind === 'listening').length,
    preguntas: count([...u, ...e], (x) => count(x.grammar, (g) => g.questions.length) + count(x.sections, (s) => s.questions.length)),
    examenes: e.length,
    frasesConAudio: count(u, (x) => x.real?.length ?? 0),
  })
}
