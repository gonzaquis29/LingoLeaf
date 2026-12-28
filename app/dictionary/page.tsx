import { courseProfile } from '@/lib/courseProfile'
import { search } from '@/lib/dictionary/search'
import { languageName } from '@/lib/languages'
import { Header } from '@/components/Layout/Header'
import { AddButton } from '@/components/Dictionary/AddButton'
import { ListenButton } from '@/components/Audio/ListenButton'

export default async function DictionaryPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams
  const { header } = await courseProfile()
  const language = header.activeLang
  const hits = await search(q, language)
  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[640px] flex-1 px-4 pb-24 pt-6">
        <h1 className="font-jakarta mb-1 text-[28px] font-extrabold">Diccionario</h1>
        <p className="mb-4 text-sm opacity-70">
          {language === 'zh' ? 'Escribe caracteres, pinyin o la palabra en inglés.' : `Escribe en ${languageName(language, 'es').toLowerCase()} o en español.`}
        </p>
        <form className="flex gap-3" action="/dictionary">
          <input name="q" defaultValue={q} aria-label="Palabra" autoComplete="off" autoCapitalize="off" className="lf-option min-w-0 flex-1 px-4 py-3 text-lg" />
          <button type="submit" className="lf-btn">Buscar</button>
        </form>
        {q && hits.length === 0 && <p className="mt-6">No encontré «{q}».</p>}
        <ul className="mt-6 flex flex-col gap-3">
          {hits.map((h, i) => (
            <li key={`${h.word}-${i}`} className="lf-panel flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xl font-extrabold">{h.word} {h.pinyin && <i className="text-base font-medium">{h.pinyin}</i>}</p>
                <p className="text-sm opacity-75">{h.meaning}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <ListenButton word={h.word} language={language} />
                <AddButton key={h.word} word={h.word} meaning={h.meaning} language={language} />
              </div>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
