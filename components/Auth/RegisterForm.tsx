'use client'

import Link from 'next/link'
import { signUp } from '@/app/actions/auth'
import { useFormActionState } from '@/lib/useFormActionState'
import { accentBase } from '@/lib/theme'
import { useT } from '@/components/i18n/I18nProvider'
import { authInputStyle, authButtonStyle, authHeadingStyle } from '@/components/Auth/authStyles'

export function RegisterForm() {
  const t = useT()
  const [state, onSubmit, pending] = useFormActionState(signUp)
  const accent = accentBase()

  return (
    <form onSubmit={onSubmit} className="font-sans">
      <h1 className="font-jakarta" style={authHeadingStyle}>
        {t('auth_register_title')}
      </h1>
      <p className="mb-5 text-sm" style={{ color: '#6B6E76' }}>
        {t('auth_register_sub')}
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
        minLength={8}
        autoComplete="new-password"
        placeholder={t('auth_password_min')}
        style={authInputStyle}
      />
      <input
        name="confirmPassword"
        type="password"
        required
        minLength={8}
        autoComplete="new-password"
        placeholder={t('auth_password_repeat')}
        style={{ ...authInputStyle, marginBottom: 8 }}
      />

      {state && 'notice' in state && (
        <p role="status" className="mb-2 text-sm font-semibold">
          {t(state.notice)}
        </p>
      )}
      {state && 'error' in state && (
        <p role="alert" className="text-sm" style={{ color: 'oklch(58% 0.20 25)' }}>
          {t(state.error)}
        </p>
      )}

      <button type="submit" disabled={pending} className="font-jakarta" style={authButtonStyle(accent)}>
        {pending ? t('auth_creating') : t('auth_register_cta')}
      </button>

      <p className="mt-4 text-center text-sm" style={{ color: '#6B6E76' }}>
        {t('auth_have_account')}{' '}
        <Link href="/login" className="font-semibold" style={{ color: accent }}>
          {t('auth_login_link')}
        </Link>
      </p>
    </form>
  )
}
