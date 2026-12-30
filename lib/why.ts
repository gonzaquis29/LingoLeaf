// Los motivos para aprender y qué parte de la app le sirve más a cada uno.
export type Why = 'viaje' | 'trabajo' | 'examen' | 'gusto'

export const WHY: { key: Why; name: string; detail: string; short: string; links: Record<string, [href: string, name: string]> }[] = [
  { key: 'viaje', name: 'Viajar', detail: 'Moverte, pedir, preguntar', short: 'para viajar', links: { fr: ['/course/fr-8', 'cómo pedir direcciones'], zh: ['/course/zh-16', 'moverse por la ciudad'], en: ['/course/en-5', 'pedir cantidades'] } },
  { key: 'trabajo', name: 'Trabajo o estudios', detail: 'Presentarte, escribir, opinar', short: 'para el trabajo o los estudios', links: { fr: ['/course/fr-25', 'hablar de tu trabajo'], zh: ['/course/zh-9', 'estudio y trabajo'], en: ['/course/en-9', 'dar consejos y opinar'] } },
  { key: 'examen', name: 'Dar un examen', detail: 'Practicar con tiempo', short: 'para dar un examen', links: { fr: ['/course/examen-2', 'práctica con tiempo, nivel B1'], zh: ['/course/examen-4', 'práctica con tiempo, HSK 1'], en: ['/course/examen-1', 'práctica con tiempo'] } },
  { key: 'gusto', name: 'Por gusto', detail: 'Leer, ver y escuchar', short: 'por gusto', links: { fr: ['/library', 'las lecturas de tu nivel'], zh: ['/library', 'las lecturas de tu nivel'], en: ['/library', 'las lecturas de tu nivel'] } },
]
