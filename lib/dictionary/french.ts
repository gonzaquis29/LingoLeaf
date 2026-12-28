// Formas de los verbos irregulares más frecuentes. La lista completa (fr-lemmas.json) la complementa.
const VERBS: Record<string, string> = {
  être: 'suis es est sommes êtes sont étais était étions étiez étaient serai seras sera serons serez seront serais serait seraient sois soit soyons soyez soient fus fut furent été étant',
  avoir: 'ai as a avons avez ont avais avait avions aviez avaient aurai auras aura aurons aurez auront aurais aurait auraient aie ait ayons ayez aient eu eue eus eut eurent ayant',
  aller: 'vais vas va allons allez vont allais allait allaient irai iras ira irons irez iront irais irait aille ailles aillent allé allée allés allées allant',
  faire: 'fais fait faisons faites font faisais faisait faisaient ferai feras fera ferons ferez feront ferais ferait fasse fasses fassent fis fit firent faisant faite faits',
  pouvoir: 'peux peut pouvons pouvez peuvent pouvais pouvait pouvaient pourrai pourra pourront pourrais pourrait puisse puisses puissent pu put',
  vouloir: 'veux veut voulons voulez veulent voulais voulait voulaient voudrai voudra voudrais voudrait veuille voulu',
  savoir: 'sais sait savons savez savent savais savait savaient saurai saura saurais saurait sache sachent su',
  venir: 'viens vient venons venez viennent venais venait venaient viendrai viendra viendrais vienne venu venue venus vint',
  prendre: 'prends prend prenons prenez prennent prenais prenait prendrai prendra prenne pris prise prit',
  voir: 'vois voit voyons voyez voient voyais voyait verrai verra verrais voie vu vue vus vit',
  dire: 'dis dit disons dites disent disais disait dirai dira dirais dise',
  devoir: 'dois doit devons devez doivent devais devait devrai devra devrais devrait doive dû due',
  mettre: 'mets met mettons mettez mettent mettais mettait mettrai mettra mette mis mise',
}

const FORMS = new Map<string, string[]>()
for (const [lemma, forms] of Object.entries(VERBS)) {
  for (const form of forms.split(' ')) FORMS.set(form, [...(FORMS.get(form) ?? []), lemma])
}

export function irregularLemmas(form: string): string[] | undefined {
  return FORMS.get(form)
}

// Reglas simples para plurales, femeninos y verbos regulares. Solo se usan si la palabra no está
// en el diccionario, y el candidato se acepta únicamente si existe en él.
const RULES: [RegExp, string][] = [
  [/aux$/, 'al'], [/s$/, ''], [/x$/, ''], [/es$/, ''], [/e$/, ''],
  [/(ées|és|ée|é)$/, 'er'], [/(ent|es|e|ons|ez|ais|ait|aient|ions|iez)$/, 'er'],
  [/(issons|issez|issent|issais|issait|it|is)$/, 'ir'], [/(ds|d)$/, 'dre'],
]

export function guessLemmas(form: string): string[] {
  return RULES.filter(([re]) => re.test(form)).map(([re, to]) => form.replace(re, to))
}
