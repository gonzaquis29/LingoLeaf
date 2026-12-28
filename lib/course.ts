import data from '@/content/course/course.json'
import type { Language } from '@/types'

export interface Question {
  question: string
  options: string[]
  correct_index: number
}

export interface Section {
  kind: 'dialogue' | 'reading' | 'listening'
  title: string
  text: string
  lines: string[][]
  questions: Question[]
}

export interface Unit {
  id: string
  language: Language
  title: string
  level: string
  minutes?: number
  intro: string
  grammar: { title: string; body: string; examples: string[][]; questions: Question[] }[]
  words: string[][]
  sections: Section[]
}

export const COURSE = data as unknown as Unit[]
