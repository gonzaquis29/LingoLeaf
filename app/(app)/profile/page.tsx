import type { Metadata } from 'next'
import Link from 'next/link'
import { changeEmail, changePassword, deleteAccount, updateLanguages } from '@/app/actions/profile'
import { signOut } from '@/app/actions/auth'
import { courseProfile } from '@/lib/courseProfile'
import { getUserIdentity } from '@/lib/supabase/auth'
import { OFFERED, languageInfo, languageName } from '@/lib/languages'
import { Page } from '@/components/Layout/Page'
import { SettingsForm } from '@/components/Profile/Forms'
import { Field } from '@/components/Shared/Field'

export const metadata: Metadata = { title: 'Perfil' }

export default async function ProfilePage() {
  const { supabase, profile, header } = await courseProfile()
  const user = await getUserIdentity(supabase)
  // Alemán y español no tienen curso: se conservan solo para quien ya los había elegido.
  const languages = [...new Set([...OFFERED, ...profile.learning_languages])]
  return (
    <Page header={header} width="list" title="Perfil" subtitle={user?.email}>
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <section className="lf-panel">
          <h2 className="text-lg font-extrabold">Idiomas que aprendes</h2>
          <SettingsForm action={updateLanguages} cta="Guardar">
            <fieldset className="flex flex-col gap-2">
              <legend className="sr-only">Idiomas que aprendes</legend>
              {languages.map((code) => (
                <label key={code} className="lf-option flex items-center gap-3 px-4 py-3 text-base font-bold has-checked:border-[var(--accent)]">
                  <input type="checkbox" name="learning_languages" value={code} defaultChecked={profile.learning_languages.includes(code)} className="h-5 w-5" />
                  {languageInfo(code)?.flag} {languageName(code)}
                  {!OFFERED.includes(code) && <span className="text-xs font-normal" style={{ color: 'var(--muted)' }}>solo lecturas, sin curso</span>}
                </label>
              ))}
            </fieldset>
          </SettingsForm>
        </section>
        <div className="flex flex-col gap-4">
          <details className="lf-panel">
            <summary className="text-lg font-extrabold">Cambiar correo</summary>
            <SettingsForm action={changeEmail} cta="Cambiar correo">
              <Field name="email" label="Correo nuevo" type="email" required autoComplete="email" />
              <Field name="password" label="Contraseña actual" type="password" required autoComplete="current-password" />
            </SettingsForm>
          </details>
          <details className="lf-panel">
            <summary className="text-lg font-extrabold">Cambiar contraseña</summary>
            <SettingsForm action={changePassword} cta="Cambiar contraseña">
              <Field name="password" label="Contraseña actual" type="password" required autoComplete="current-password" />
              <Field name="next" label="Contraseña nueva" type="password" required minLength={8} autoComplete="new-password" />
              <Field name="repeat" label="Repite la nueva" type="password" required minLength={8} autoComplete="new-password" />
            </SettingsForm>
          </details>
          <section className="lf-panel">
            <h2 className="text-lg font-extrabold">Tus datos</h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>Un archivo con tus palabras, textos, avances y perfil.</p>
            <a href="/api/mis-datos" download className="lf-btn lf-btn-soft mt-3">Descargar mis datos</a>
          </section>
          <details className="lf-panel">
            <summary className="text-lg font-extrabold">Borrar la cuenta</summary>
            <p className="mt-2 text-sm">Se borran tu perfil, tus palabras, los textos que subiste y todos tus avances. No se puede deshacer.</p>
            <SettingsForm action={deleteAccount} cta="Borrar mi cuenta para siempre" danger>
              <Field name="confirm" label="Escribe BORRAR para confirmar" required autoComplete="off" />
              <Field name="password" label="Tu contraseña" type="password" required autoComplete="current-password" />
            </SettingsForm>
          </details>
          <form action={signOut}><button type="submit" className="lf-btn lf-btn-soft">Cerrar sesión</button></form>
        </div>
      </div>
      <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm underline" aria-label="Información">
        <Link href="/creditos">Créditos y licencias</Link><Link href="/terminos">Términos</Link><Link href="/privacidad">Privacidad</Link><Link href="/reembolsos">Reembolsos</Link><Link href="/contacto">Contacto</Link><Link href="/reclamaciones">Libro de Reclamaciones</Link>
      </nav>
    </Page>
  )
}
