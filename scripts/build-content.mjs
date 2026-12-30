// Convierte content/course/*.txt en content/course/course.json.  Uso: node scripts/build-content.mjs
// Formato: "# título | nivel[ | tras id]" (o "# título | idioma | nivel | minutos" en exámenes), "> intro",
// "== gramática", "- ejemplo | traducción", "? pregunta | *correcta | otra", "W palabra=significado; …",
// "D diálogo" + "Nombre: frase | traducción", "R lectura" + texto, "L escucha" + "Nombre: frase", "q pregunta | …",
// "E consigna | modelo" (escritura), "C lo que se podrá hacer". En la gramática, «¶» separa párrafos. Las frases de ejemplo sueltas están en frases.txt: "id | palabra=frase; …".
// Los ids salen del orden en el archivo y el progreso se guarda con ellos: las lecciones nuevas van
// siempre al final de <idioma>-nuevas.txt y "tras id" dice en qué lugar del curso se muestran.
import { blank } from '../lib/cloze.ts'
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
    } else if (line.startsWith('E ')) {
      const [task, model] = rest.split(' | ')
      unit.writing = { task, model }
    } else if (line.startsWith('C ')) (unit.can ??= []).push(rest)
    else if (line.startsWith('q ')) block.questions.push(question(rest, unit.title))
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

const LANGS = ['fr', 'zh', 'en']
const file = (name) => (existsSync(new URL(`../content/course/${name}`, import.meta.url)) ? read(name) : '')
const units = LANGS.flatMap((language) => {
  const base = parse(read(`${language}.txt`), ([title, level], n) => ({ id: `${language}-${n}`, language, title, level }))
  const added = parse(file(`${language}-nuevas.txt`), ([title, level, after], n) => ({ id: `${language}-${base.length + n}`, language, title, level, after: after?.replace('tras ', '') }))
  // Cada lección nueva se coloca detrás de la que indica, y después de las que ya se colocaron ahí.
  for (const { after, ...unit } of added) {
    let at = base.findIndex((u) => u.id === after)
    if (at < 0) throw new Error(`Lección sin lugar: ${unit.title}`)
    while (added.some((u) => u.id === base[at + 1]?.id && u.after === after)) at++
    base.splice(at + 1, 0, unit)
  }
  return base
})
// Unidades escritas de nuevo (<idioma>-unidad1.txt): "es fr-0" dice a qué lección sustituyen, sin cambiarle el id ni el lugar.
for (const language of LANGS) {
  for (const { target, ...fresh } of parse(file(`${language}-unidad1.txt`), ([title, level, id]) => ({ language, title, level, target: id.replace('es ', '') }))) {
    const at = units.findIndex((u) => u.id === target)
    if (at < 0) throw new Error(`No existe la lección ${target}`)
    units[at] = { id: target, ...fresh }
  }
}
// Ampliaciones (<idioma>-extra.txt): mismo formato; el "# título" dice a qué lección se suman.
for (const language of LANGS) {
  for (const extra of parse(file(`${language}-extra.txt`), ([title]) => ({ language, title }))) {
    const unit = units.find((u) => u.language === language && u.title === extra.title)
    if (!unit) throw new Error(`Ampliación sin lección: ${extra.title}`)
    unit.grammar.push(...extra.grammar)
    unit.words.push(...extra.words)
    unit.sections.push(...extra.sections)
    if (extra.writing) unit.writing = extra.writing
  }
}

// Género de los sustantivos franceses: sale del diccionario y se corrige a mano donde duda o se equivoca.
const dict = JSON.parse(readFileSync(new URL('../data/dict/fr-es.json', import.meta.url), 'utf8'))
const NOT_NOUN = new Set(
  "tout deux bon blanc rouge bonjour salut oui pardon monsieur madame français espagnol anglais chinois péruvien un huit neuf cent midi aujourd'hui manger derrière parler noir bleu vert jaune froid dernier dîner pendant autrefois souvenir prochain nécessaire ancien calme goûter étranger pouvoir vouloir devoir rien vide rapide mieux propre vieux sérieux grand fort drôle paresseux conseiller merci bienvenue gauche droite personne lunettes vacances toux bien j'aime lundi mardi mercredi jeudi vendredi samedi dimanche".split(' ')
)
const GENDER = {
  livre: 'm', enfant: 'mf', professeur: 'm', médecin: 'm', vélo: 'm', automne: 'm', mois: 'm', bénévole: 'mf', réforme: 'f', 'appartement partagé': 'm', inscription: 'f',
  'année prochaine': 'f', chef: 'm', collègue: 'mf', 'quartier populaire': 'm', concertation: 'f', aménagement: 'm', média: 'm', journaliste: 'mf', témoin: 'm', 'porte-parole': 'mf',
  compétence: 'f', propriétaire: 'mf', locataire: 'mf', inconvénient: 'm', sécheresse: 'f', regret: 'm', toux: 'f', goûter: 'm', souvenir: 'm', étranger: 'm', étape: 'f',
  parents: 'pl', loisirs: 'pl', 'vacances scolaires': 'pl', vacances: 'pl', travaux: 'pl', cheveux: 'pl', yeux: 'pl', charges: 'pl', lunettes: 'pl',
}
const NOUN_IF = { goûter: /merienda/, souvenir: /recuerdo/, étranger: /extranjero/, ferme: /granja/, avocat: /abogado|palta/, conseiller: /consejero/, poste: /correo/ }
for (const unit of units.filter((u) => u.language === 'fr')) {
  for (const pair of unit.words) {
    const [word, meaning] = pair
    let gender = GENDER[word]
    if (!gender && !NOT_NOUN.has(word)) gender = { masc: 'm', fem: 'f' }[dict[word]?.find(([pos]) => pos === 'n')?.[1]]
    if (NOUN_IF[word] && !NOUN_IF[word].test(meaning)) gender = word === 'poste' ? 'm' : undefined
    if (gender) pair[2] = gender
  }
}

// Frases de Tatoeba con grabación. Solo entran las voces cuya licencia permite uso comercial.
const optional = (name) => (file(name) ? JSON.parse(read(name)) : {})
const voices = optional('voices.json')
for (const unit of units) if (voices[unit.id]?.length) unit.real = voices[unit.id].filter((s) => /^(CC0|CC BY|CC BY-SA)( |$)/.test(s.license))
// Cada palabra lleva una frase donde aparece: de su lección, de otra del mismo nivel o menor, o escrita en frases.txt.
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'HSK1', 'HSK2', 'HSK3']
const splitSentences = (text, language) => [...new Intl.Segmenter(language, { granularity: 'sentence' }).segment(text)].map((x) => x.segment.trim())
const phrasesOf = (u) =>
  [
    ...u.sections.flatMap((x) => [...x.lines.map(([, said]) => said), ...(x.text ? splitSentences(x.text, u.language) : [])]),
    ...u.grammar.flatMap((g) => g.examples.map(([example]) => example)),
    ...(u.real ?? []).map((r) => r.text),
  ].filter((x) => x && !/[=/]/.test(x) && x.length <= (u.language === 'zh' ? 32 : 110))
const uses = {}
for (const line of read('frases.txt').split('\n').filter(Boolean)) {
  const [id, list] = line.split(' | ')
  // El separador es "; " seguido de "palabra=": así una frase puede llevar punto y coma.
  uses[id] = Object.fromEntries(list.split(/; (?=[^=;]+=)/).map((pair) => pair.split('=')))
}
const missing = []
for (const unit of units) {
  const others = units.filter((u) => u !== unit && u.language === unit.language && LEVELS.indexOf(u.level) <= LEVELS.indexOf(unit.level))
  const pool = [unit, ...others].flatMap(phrasesOf)
  unit.context = {}
  for (const [word] of unit.words) {
    const own = uses[unit.id]?.[word]
    const found = own ?? pool.find((x) => x.replace(/[.!?。！？]/g, '').trim().toLowerCase() !== word.toLowerCase() && blank(x, word))
    if (found) unit.context[word] = found
    else missing.push(`${unit.id} ${word}`)
    if (own && !blank(own, word)) throw new Error(`La frase no contiene «${word}» (${unit.id}): ${own}`)
  }
}
if (missing.length) console.log('Palabras sin frase:', missing.length, missing.join('; '))
const exams = parse(read('exams.txt'), ([title, language, level, minutes, after], n) => ({ context: {}, id: `examen-${n}`, language, title, level, minutes: Number(minutes), ...(after && { after: after.replace('tras ', '') }) }))
writeFileSync(new URL('../content/course/course.json', import.meta.url), JSON.stringify([...units, ...exams]))

const count = (list, f) => list.reduce((sum, u) => sum + f(u), 0)
for (const language of LANGS) {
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
