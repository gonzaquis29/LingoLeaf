import Link from 'next/link'
import { courseProfile } from '@/lib/courseProfile'
import { Header } from '@/components/Layout/Header'
import { Mistakes } from '@/components/Course/Mistakes'

export default async function MistakesPage() {
  const { header } = await courseProfile()
  return (
    <>
      <Header {...header} />
      <main className="mx-auto w-full max-w-[640px] flex-1 px-5 pb-24 pt-8">
        <Link href="/practice" className="text-sm underline">← Practicar</Link>
        <h1 className="font-jakarta mb-4 mt-4 text-2xl font-extrabold">Mis errores</h1>
        <Mistakes language={header.activeLang} />
      </main>
    </>
  )
}
