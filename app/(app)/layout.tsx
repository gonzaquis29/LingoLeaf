import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserIdentity } from '@/lib/supabase/auth'
import { CloudSync } from '@/components/CloudSync'
import { UserProvider } from '@/components/UserProvider'

export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await getUserIdentity(await createClient())
  if (!user) redirect('/login')
  return (
    <UserProvider initial={user.email?.trim().charAt(0).toUpperCase() ?? ''}>
      <a href="#contenido" className="lf-skip">Saltar al contenido</a>
      {children}
      <CloudSync />
    </UserProvider>
  )
}
