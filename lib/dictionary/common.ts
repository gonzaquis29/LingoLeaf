// Palabras muy frecuentes cuya entrada de diccionario confunde más de lo que ayuda (artículos,
// contracciones, partículas). Revisadas a mano.
export const FRENCH_COMMON: Record<string, string> = {
  le: 'el', la: 'la', les: 'los, las', "l'": 'el, la (ante vocal)', un: 'un', une: 'una', des: 'unos, unas; de los, de las',
  du: 'del; algo de', au: 'al', aux: 'a los, a las', de: 'de', "d'": 'de', 'à': 'a, en', et: 'y', ou: 'o', 'où': 'donde',
  je: 'yo', "j'": 'yo', tu: 'tú', il: 'él', elle: 'ella', on: 'uno, se, nosotros', nous: 'nosotros', vous: 'usted, ustedes, vosotros',
  ils: 'ellos', elles: 'ellas', ne: 'no (negación)', "n'": 'no (negación)', pas: 'no (con ne); paso', que: 'que', "qu'": 'que', qui: 'quien, que',
  ce: 'este, eso', "c'": 'esto, eso', 'ça': 'eso', se: 'se', "s'": 'se; si', dans: 'en, dentro de', avec: 'con', pour: 'para, por', sur: 'sobre', en: 'en; de ello',
}

export const CHINESE_COMMON: Record<string, [pinyin: string, meaning: string]> = {
  的: ['de', 'possessive / attributive particle'], 了: ['le', 'completed action or new situation (particle)'],
  着: ['zhe', 'ongoing action or state (particle)'], 过: ['guò', 'to pass; (after a verb) have done before'],
  得: ['de', 'links a verb to its result or degree'], 地: ['de', 'turns a word into an adverb (also dì: ground)'],
  吗: ['ma', 'yes/no question particle'], 呢: ['ne', 'particle: and…? / ongoing'], 吧: ['ba', 'suggestion particle'],
  和: ['hé', 'and; with'], 都: ['dōu', 'all; both'], 还: ['hái', 'still; also'], 行: ['xíng', 'to walk; OK (háng: row, trade)'],
  长: ['cháng', 'long (zhǎng: to grow)'], 个: ['gè', 'general measure word'], 是: ['shì', 'to be'], 在: ['zài', 'at; in; (ongoing action)'],
}
