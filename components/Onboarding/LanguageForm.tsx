'use client'

import { useState } from 'react'
import { saveLanguages } from '@/app/actions/onboarding'
import { useFormActionState } from '@/lib/useFormActionState'
import { LANGUAGES, languageName } from '@/lib/languages'
import { accentBase } from '@/lib/theme'
import { authButtonStyle, authHeadingStyle } from '@/components/Auth/authStyles'
import { LangPill } from '@/components/Shared/LangPill'
import { useUiLang } from '@/components/i18n/I18nProvider'
import { t as translate } from '@/lib/i18n/t'
import type { DictKey } from '@/lib/i18n/dict'
import type { Language } from '@/types'

export function LanguageForm() {
  const detected = useUiLang()
  // Al elegir el idioma nativo, esta pantalla ya se muestra en ese idioma (sin esperar a guardar).
  const [native, setNative] = useState<Language>(detected)
  const t = (key: DictKey) => translate(key, native)
  const [state, onSubmit, pending] = useFormActionState(saveLanguages)

  return (
    <form onSubmit={onSubmit} className="font-sans">
      <h1 className="font-jakarta" style={authHeadingStyle}>
        {t('onb_native_title')}
      </h1>
      <p className="mb-6 text-sm" style={{ color: '#6B6E76' }}>
        {t('onb_native_sub')}
      </p>
      <div className="mb-7 flex flex-wrap gap-2.5">
        {LANGUAGES.map((lang) => (
          <LangPill
            key={lang.code}
            inputType="radio"
            name="native_language"
            value={lang.code}
            // Cada idioma con su propio nombre: quien no lee el idioma actual igual reconoce el suyo.
            label={languageName(lang.code, lang.code)}
            flag={lang.flag}
            defaultChecked={lang.code === detected}
            onChange={() => setNative(lang.code)}
          />
        ))}
      </div>

      <h2 className="font-jakarta" style={{ ...authHeadingStyle, fontSize: 20 }}>
        {t('onb_learning_title')}
      </h2>
      <p className="mb-6 text-sm" style={{ color: '#6B6E76' }}>
        {t('onb_learning_sub')}
      </p>
      <div className="mb-7 flex flex-wrap gap-2.5">
        {LANGUAGES.map((lang) => (
          <LangPill
            key={lang.code}
            inputType="checkbox"
            name="learning_languages"
            value={lang.code}
            label={languageName(lang.code, native)}
            flag={lang.flag}
          />
        ))}
      </div>

      {state?.error && (
        <p role="alert" className="mb-3 text-sm" style={{ color: 'oklch(58% 0.20 25)' }}>
          {t(state.error)}
        </p>
      )}

      <button type="submit" disabled={pending} className="font-jakarta" style={authButtonStyle(accentBase())}>
        {pending ? t('common_saving') : t('onb_continue')}
      </button>
    </form>
  )
}
