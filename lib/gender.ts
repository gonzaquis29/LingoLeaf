import { COURSE } from '@/lib/course'

// Género de los sustantivos franceses del curso, para enseñarlos siempre con su artículo.
const GENDER = new Map(COURSE.filter((u) => u.language === 'fr').flatMap((u) => u.words.filter((w) => w[2]).map((w) => [w[0].toLowerCase(), w[2]] as const)))
export const genderOf = (word: string, language: string) => (language === 'fr' ? GENDER.get(word.toLowerCase()) : undefined)
