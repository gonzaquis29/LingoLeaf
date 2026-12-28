'use client'

import Link from 'next/link'
import { signIn } from '@/app/actions/auth'
import { useFormActionState } from '@/lib/useFormActionState'
import { accentBase } from '@/lib/theme'
import { useT } from '@/components/i18n/I18nProvider'
import { authInputStyle, authButtonStyle, authHeadingStyle } from '@/components/Auth/authStyles'

export function LoginForm() {
  const t = useT()
  const [state, onSubmit, pending] = useFormActionState(signIn)
  const accent = accentBase()

  return (
    <form onSubmit={onSubmit} className="font-sans">
      <h1 className="font-jakarta" style={authHeadingStyle}>
        {t('auth_login_title')}
      </h1>
      <p className="mb-5 text-sm" style={{ color: '#6B6E76' }}>
        {t('auth_login_sub')}
      </p>

      <input
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder={t('auth_email_ph')}
        style={authInputStyle}
      />
      <input
        name="password"
        type="password"
        required
        autoComplete="current-password"
        placeholder={t('auth_password')}
        style={{ ...authInputStyle, marginBottom: 8 }}
      />

      <p className="mb-2 text-right text-sm">
        <Link href="/forgot" className="underline" style={{ color: '#6B6E76' }}>
          {t('auth_forgot')}
        </Link>
      </p>

      {state?.error && (
        <p role="alert" className="text-sm" style={{ color: 'oklch(58% 0.20 25)' }}>
          {t(state.error)}
        </p>
      )}

      <button type="submit" disabled={pending} className="font-jakarta" style={authButtonStyle(accent)}>
        {pending ? t('auth_logging_in') : t('auth_login_cta')}
      </button>

      <p className="mt-4 text-center text-sm" style={{ color: '#6B6E76' }}>
        {t('auth_no_account')}{' '}
        <Link href="/register" className="font-semibold" style={{ color: accent }}>
          {t('auth_register_link')}
        </Link>
      </p>
    </form>
  )
}
