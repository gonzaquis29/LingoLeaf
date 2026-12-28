// Palabras muy frecuentes cuya entrada de diccionario confunde más de lo que ayuda (artículos,
// contracciones, partículas). Revisadas a mano.
export const FRENCH_COMMON: Record<string, string> = {
  ma: 'mi (femenino)', mon: 'mi', mes: 'mis', ta: 'tu (femenino)', ton: 'tu; tono', tes: 'tus',
  sa: 'su (femenino)', son: 'su; sonido', ses: 'sus', notre: 'nuestro, nuestra', nos: 'nuestros, nuestras', votre: 'su, vuestro',
  vos: 'sus, vuestros', leur: 'su (de ellos); les', leurs: 'sus (de ellos)', cette: 'esta, esa', ces: 'estos, esos', cet: 'este, ese',
  tout: 'todo', toute: 'toda', tous: 'todos', toutes: 'todas', me: 'me', te: 'te',
  lui: 'le; él', moi: 'yo, mí', toi: 'tú, ti', quel: 'qué, cuál', quelle: 'qué, cuál (femenino)', quels: 'qué, cuáles',
  quelles: 'qué, cuáles (femenino)', avoir: 'tener; haber', a: 'tiene; ha (avoir)', as: 'tienes; has (avoir)', ai: 'tengo; he (avoir)', avons: 'tenemos; hemos (avoir)',
  avez: 'tienen, tenéis; han (avoir)', ont: 'tienen; han (avoir)', 'être': 'ser; estar', suis: 'soy, estoy (être); sigo (suivre)', es: 'eres, estás (être)', est: 'es, está (être); este',
  sommes: 'somos, estamos (être)', 'êtes': 'son, están; sois (être)', sont: 'son, están (être)', aller: 'ir', vais: 'voy (aller)', vas: 'vas (aller)',
  va: 'va (aller)', allons: 'vamos (aller)', allez: 'van, vais (aller)', vont: 'van (aller)', soeur: 'hermana', 'sœur': 'hermana',
  le: 'el', la: 'la', les: 'los, las', "l'": 'el, la (ante vocal)', un: 'un', une: 'una',
  des: 'unos, unas; de los, de las', du: 'del; algo de', au: 'al', aux: 'a los, a las', de: 'de', "d'": 'de',
  'à': 'a, en', et: 'y', ou: 'o', 'où': 'donde', je: 'yo', "j'": 'yo',
  tu: 'tú', il: 'él', elle: 'ella', on: 'uno, se, nosotros', nous: 'nosotros', vous: 'usted, ustedes, vosotros',
  ils: 'ellos', elles: 'ellas', ne: 'no (negación)', "n'": 'no (negación)', pas: 'no (con ne); paso', que: 'que',
  "qu'": 'que', qui: 'quien, que', ce: 'este, eso', "c'": 'esto, eso', 'ça': 'eso', se: 'se',
  "s'": 'se; si', dans: 'en, dentro de', avec: 'con', pour: 'para, por', sur: 'sobre', en: 'en; de ello',
}

export const CHINESE_COMMON: Record<string, [pinyin: string, meaning: string]> = {
  的: ['de', 'possessive / attributive particle'], 了: ['le', 'completed action or new situation (particle)'],
  着: ['zhe', 'ongoing action or state (particle)'], 过: ['guò', 'to pass; (after a verb) have done before'],
  得: ['de', 'links a verb to its result or degree'], 地: ['de', 'turns a word into an adverb (also dì: ground)'],
  吗: ['ma', 'yes/no question particle'], 呢: ['ne', 'particle: and…? / ongoing'], 吧: ['ba', 'suggestion particle'],
  和: ['hé', 'and; with'], 都: ['dōu', 'all; both'], 还: ['hái', 'still; also'], 行: ['xíng', 'to walk; OK (háng: row, trade)'],
  长: ['cháng', 'long (zhǎng: to grow)'], 个: ['gè', 'general measure word'], 是: ['shì', 'to be'], 在: ['zài', 'at; in; (ongoing action)'],
}

export const GERMAN_COMMON: Record<string, string> = {
  der: 'el', die: 'la; los, las', das: 'lo, el (neutro); eso', den: 'el, al; a los', dem: 'al, a la', des: 'del',
  ein: 'un', eine: 'una', einen: 'un (acusativo)', einem: 'a un', einer: 'de una, a una', eines: 'de un',
  jeder: 'cada, cada uno', jede: 'cada', jedes: 'cada', jeden: 'cada', andere: 'otro, otra', anderen: 'otros, otras',
  und: 'y', oder: 'o', aber: 'pero', ich: 'yo', du: 'tú', er: 'él', sie: 'ella; ellos; usted', es: 'ello', wir: 'nosotros', ihr: 'vosotros; su (de ella/ellos)',
  nicht: 'no', kein: 'ningún', ist: 'es, está (sein)', sind: 'son, están (sein)', war: 'era, estaba (sein)', hat: 'tiene, ha (haben)',
  in: 'en', im: 'en el', am: 'en el, junto al', zu: 'a, hacia; demasiado', zum: 'al, para el', zur: 'a la', mit: 'con', von: 'de', für: 'para', auf: 'sobre, en',
}

export const ENGLISH_COMMON: Record<string, string> = {
  the: 'el, la, los, las', a: 'un, una', an: 'un, una', and: 'y', or: 'o', but: 'pero', of: 'de', to: 'a; para', in: 'en', on: 'en, sobre', at: 'en, a',
  for: 'para, por', with: 'con', i: 'yo', you: 'tú, usted, ustedes', he: 'él', she: 'ella', it: 'ello, eso', we: 'nosotros', they: 'ellos',
  is: 'es, está', are: 'son, están', was: 'era, estaba', were: 'eran, estaban', am: 'soy, estoy', be: 'ser, estar', not: 'no',
  saw: 'vio, vi (pasado de see); sierra', went: 'fue, fui (pasado de go)', see: 'ver', go: 'ir', got: 'consiguió, recibió (pasado de get)',
  this: 'este, esto', that: 'ese, eso; que', my: 'mi', his: 'su (de él)', her: 'su (de ella); la', their: 'su (de ellos)', do: 'hacer; (auxiliar)', does: 'hace; (auxiliar)',
}
