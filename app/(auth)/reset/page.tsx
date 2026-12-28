import { redirect } from 'next/navigation'
import { AuthCard } from '@/components/Auth/AuthCard'
import { ResetForm } from '@/components/Auth/ResetForm'
import { createClient } from '@/lib/supabase/server'
import { getUserId } from '@/lib/supabase/auth'

// Solo se llega con la sesión que abre el enlace del correo.
export default async function Page() {
  if (!(await getUserId(await createClient()))) redirect('/forgot')
  return (
    <AuthCard>
      <ResetForm />
    </AuthCard>
  )
}
