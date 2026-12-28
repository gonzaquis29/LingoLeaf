'use client'

import { updatePassword } from '@/app/actions/auth'
import { useFormActionState } from '@/lib/useFormActionState'
import { accentBase } from '@/lib/theme'
import { useT } from '@/components/i18n/I18nProvider'
import { authInputStyle, authButtonStyle, authHeadingStyle } from '@/components/Auth/authStyles'

export function ResetForm() {
  const t = useT()
  const [state, onSubmit, pending] = useFormActionState(updatePassword)
  const accent = accentBase()

  return (
    <form onSubmit={onSubmit} className="font-sans">
      <h1 className="font-jakarta mb-5" style={authHeadingStyle}>
        {t('auth_new_password')}
      </h1>
      <input name="password" type="password" required minLength={8} autoComplete="new-password" placeholder={t('auth_password_min')} style={authInputStyle} />
      <input name="confirmPassword" type="password" required minLength={8} autoComplete="new-password" placeholder={t('auth_password_repeat')} style={authInputStyle} />
      {state && 'error' in state && (
        <p role="alert" className="text-sm" style={{ color: 'oklch(58% 0.20 25)' }}>
          {t(state.error)}
        </p>
      )}
      <button type="submit" disabled={pending} className="font-jakarta" style={authButtonStyle(accent)}>
        {t('vocab_save')}
      </button>
    </form>
  )
}
