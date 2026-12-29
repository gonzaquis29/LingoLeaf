import type { MyWord } from '@/lib/courseProfile'
import type { VocabEntry } from '@/components/Reader/InteractiveText'

// Palabras guardadas, por su forma en minúsculas, como las busca el texto tocable.
export const vocabEntries = (words: MyWord[]): Record<string, VocabEntry> =>
  Object.fromEntries(words.map((v) => [v.word.toLowerCase(), { word: v.word, translation: v.translation, status: v.status, repetitions: v.repetitions }]))
