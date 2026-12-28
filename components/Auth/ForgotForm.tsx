'use client'

import Link from 'next/link'
import { requestPasswordReset } from '@/app/actions/auth'
import { useFormActionState } from '@/lib/useFormActionState'
import { accentBase } from '@/lib/theme'
import { useT } from '@/components/i18n/I18nProvider'
import { authInputStyle, authButtonStyle, authHeadingStyle } from '@/components/Auth/authStyles'

export function ForgotForm() {
  const t = useT()
  const [state, onSubmit, pending] = useFormActionState(requestPasswordReset)
  const accent = accentBase()

  return (
    <form onSubmit={onSubmit} className="font-sans">
      <h1 className="font-jakarta mb-5" style={authHeadingStyle}>
        {t('auth_forgot')}
      </h1>
      <input name="email" type="email" required autoComplete="email" placeholder={t('auth_email_ph')} style={authInputStyle} />
      {state && (
        <p role="status" className="text-sm font-semibold">
          {t('error' in state ? state.error : state.notice)}
        </p>
      )}
      <button type="submit" disabled={pending} className="font-jakarta" style={authButtonStyle(accent)}>
        {t('auth_reset_cta')}
      </button>
      <p className="mt-4 text-center text-sm">
        <Link href="/login" className="underline">
          {t('auth_back_login')}
        </Link>
      </p>
    </form>
  )
}
