import { frenchArticle } from '@/lib/article'

const TONE = { m: '#1f5fa8', f: '#b3261e', x: 'var(--muted)' }

// La palabra con su artículo: azul masculino, rojo femenino, y siempre escrito, no solo en color.
export function Word({ word, gender }: { word: string; gender?: string }) {
  const article = frenchArticle(word, gender)
  if (!article) return <>{word}</>
  return (
    <>
      <span style={{ color: TONE[article.tone] }}>{article.text}</span>
      {word}
      {article.mark && <> <small className="text-xs font-semibold" style={{ color: TONE[article.tone] }}>{article.mark}</small></>}
    </>
  )
}
