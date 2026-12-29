import type { ReactNode } from 'react'
import { SiteFooter, SiteHeader } from '@/components/Public/Site'

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="contenido" className="flex-1">{children}</main>
      <SiteFooter />
    </>
  )
}
