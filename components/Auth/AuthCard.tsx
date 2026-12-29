import type { ReactNode } from 'react'
import Link from 'next/link'
import { Logo } from '@/components/Layout/Logo'
import { Photo } from '@/components/Shared/Photo'
import { HERO } from '@/lib/photos'

export function AuthCard({ children }: { children: ReactNode }) {
  return (
    <main className="grid min-h-dvh flex-1 lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-10 sm:px-10">
        <div className="mx-auto w-full max-w-[420px]">
          <Link href="/" className="mb-8 inline-block"><Logo size={30} /></Link>
          {children}
        </div>
      </div>
      <Photo src={HERO.fr} eager sizes="50vw" className="sticky top-0 hidden h-dvh w-full object-cover lg:block" />
    </main>
  )
}
