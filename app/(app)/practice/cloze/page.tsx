import type { Metadata } from 'next'
import Link from 'next/link'
import { courseProfile } from '@/lib/courseProfile'
import { COURSE } from '@/lib/course'
import { blank } from '@/lib/cloze'
import { lookup } from '@/lib/dictionary'
import { genderOf } from '@/lib/gender'
import { t } from '@/lib/i18n/t'
import { Page } from '@/components/Layout/Page'
import { ClozeSession } from '@/components/Practice/ClozeSession'

export const metadata: Metadata = { title: 'Completar frases' }

const ROUND = 10

function shuffle<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

export default async function ClozePage() {
  const { supabase, userId, lang, header } = await courseProfile()
  const { data: words, error } = await supabase
    .from('vocabulary').select('word, translation, context').eq('user_id', userId).eq('language', lang)
    .order('last_reviewed_at', { ascending: false, nullsFirst: false }).limit(200)
  if (error) throw new Error(`Base de datos: ${error.message}`)
  const taught = new Map(COURSE.filter((u) => u.language === lang).flatMap((u) => Object.entries(u.context)))
  const chosen = shuffle(words)
    .flatMap((w) => {
      const sentence = taught.get(w.word) ?? w.context
      const hidden = sentence ? blank(sentence, w.word) : null
      return sentence && hidden ? [{ word: w.word as string, translation: w.translation as string, sentence: sentence as string, hidden }] : []
    })
    .slice(0, ROUND)
  const items = await Promise.all(chosen.map(async (w) => ({ ...w, gender: genderOf(w.word, lang), pinyin: lang === 'zh' ? (await lookup(w.word, 'zh'))?.pinyin : undefined })))

  return (
    <Page header={header} width="read" back={{ href: '/practice', label: 'Practicar' }} title="Completar frases">
      {items.length === 0 ? (
        <div className="lf-panel text-center">
          <p className="mb-4">{t('practice_empty')}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/course" className="lf-btn">Ir al curso</Link>
            <Link href="/library" className="lf-btn lf-btn-soft">Ir a Leer</Link>
          </div>
        </div>
      ) : <ClozeSession items={items} language={lang} />}
    </Page>
  )
}
