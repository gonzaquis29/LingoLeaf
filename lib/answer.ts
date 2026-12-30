import { plainPinyin } from '@/lib/dictionary/pinyin'

// «article» y «tone»: la palabra está bien, pero el género o el tono no. En esos idiomas es parte de la palabra.
export type Verdict = 'right' | 'accent' | 'article' | 'tone' | 'wrong'
export const isRight = (v: Verdict) => v === 'right' || v === 'accent'

// Los signos del final y los de adentro no cuentan: «Bonjour!» vale lo mismo que «bonjour».
const norm = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’`´]/g, "'").replace(/[.,;:!?¡¿…«»"。，！？、]/gu, ' ').replace(/\s+/g, ' ').trim()
const noAccents = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae')

const ARTICLE = /^(?:(le|la|les|un|une|des)\s+|(l)'\s*)(?=\p{L})/u
const ALLOWED: Record<string, string> = { le: 'm mf', un: 'm mf', la: 'f mf', une: 'f mf', les: 'pl', des: 'pl', l: 'm f mf' }

const TONES = ['āáǎà', 'ēéěè', 'īíǐì', 'ōóǒò', 'ūúǔù', 'ǖǘǚǜ']
// Los tonos escritos, con marcas (nǐ hǎo) o con números (ni3 hao3). Vacío si no puso ninguno.
const tones = (s: string) =>
  [...s.toLowerCase().normalize('NFC')].flatMap((c) => {
    const at = TONES.map((marks) => marks.indexOf(c)).find((i) => i >= 0)
    return at !== undefined ? [at + 1] : /[1-4]/.test(c) ? [Number(c)] : []
  }).join('')

// En chino se acepta el carácter o su pinyin. Sin tonos vale; con tonos, tienen que ser los correctos.
export function checkAnswer(input: string, word: string, { pinyin, gender }: { pinyin?: string; gender?: string } = {}): Verdict {
  const said = norm(input)
  const target = norm(word)
  if (!said) return 'wrong'
  if (said === target) return 'right'
  if (pinyin) {
    const same = pinyin.split(' / ').filter((p) => plainPinyin(p) === plainPinyin(input))
    if (!same.length) return 'wrong'
    return !tones(input) || same.some((p) => tones(p) === tones(input)) ? 'right' : 'tone'
  }
  const found = said.match(ARTICLE)
  const bare = found ? said.slice(found[0].length) : said
  const wanted = target.replace(ARTICLE, '')
  const verdict: Verdict = bare === wanted ? 'right' : noAccents(bare) === noAccents(wanted) ? 'accent' : 'wrong'
  if (verdict !== 'wrong' && found && gender && !ALLOWED[found[1] ?? found[2]].split(' ').includes(gender)) return 'article'
  return verdict
}
