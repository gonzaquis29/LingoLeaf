import { redirect } from 'next/navigation'

// El diccionario vive dentro de «Palabras».
export default async function DictionaryPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  redirect(q ? `/vocabulary?q=${encodeURIComponent(q)}` : '/vocabulary')
}
