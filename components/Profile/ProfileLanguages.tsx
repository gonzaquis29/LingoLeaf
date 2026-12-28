'use client'

import { updateLanguages } from '@/app/actions/profile'
import { useFormActionState } from '@/lib/useFormActionState'
import { LANGUAGES, languageName } from '@/lib/languages'
import { LangPill } from '@/components/Shared/LangPill'
import { authButtonStyle } from '@/components/Auth/authStyles'
import { accentBase, CARD_RADIUS, COLORS } from '@/lib/theme'
import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useT, useUiLang } from '@/components/i18n/I18nProvider'
import type { Language } from '@/types'

// AC US7.3: cambiar idioma nativo o agregar/quitar idiomas aprendidos.
export function ProfileLanguages({
  nativeLanguage,
  learningLanguages,
  activeLang,
}: {
  nativeLanguage: Language
  learningLanguages: Language[]
  activeLang: Language
}) {
  const t = useT()
  const uiLang = useUiLang()
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const [state, onSubmit, pending] = useFormActionState(updateLanguages)

  // Cambiar el idioma nativo cambia el idioma de TODA la interfaz, y router.refresh() no recalcula el
  // layout raíz (donde se decide), así que en ese caso se recarga la página. Si solo cambiaron los
  // idiomas a aprender, basta refrescar los datos (header, idioma activo).
  useEffect(() => {
    if (!state || !('saved' in state)) return
    const chosen = formRef.current?.querySelector<HTMLInputElement>('input[name=native_language]:checked')?.value
    if (chosen && chosen !== nativeLanguage) window.location.reload()
    else router.refresh()
  }, [state, router, nativeLanguage])

  return (
    <form ref={formRef} onSubmit={onSubmit}>
      <section
        className="mb-5 p-5"
        style={{ background: COLORS.creamCard, borderRadius: CARD_RADIUS, border: '1px solid rgba(20,24,28,0.08)' }}
      >
        <h2 className="font-jakarta mb-3" style={{ fontSize: 14, fontWeight: 800, color: COLORS.ink }}>
          {t('profile_native_language')}
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {LANGUAGES.map((lang) => (
            <LangPill
              key={lang.code}
              inputType="radio"
              name="native_language"
              value={lang.code}
              label={languageName(lang.code, lang.code)}
              flag={lang.flag}
              defaultChecked={lang.code === nativeLanguage}
            />
          ))}
        </div>
      </section>

      <section
        className="mb-5 p-5"
        style={{ background: COLORS.creamCard, borderRadius: CARD_RADIUS, border: '1px solid rgba(20,24,28,0.08)' }}
      >
        <h2 className="font-jakarta mb-3" style={{ fontSize: 14, fontWeight: 800, color: COLORS.ink }}>
          {t('profile_learning_languages')}
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {LANGUAGES.map((lang) => (
            <LangPill
              key={lang.code}
              inputType="checkbox"
              name="learning_languages"
              value={lang.code}
              label={languageName(lang.code, uiLang)}
              flag={lang.flag}
              defaultChecked={learningLanguages.includes(lang.code)}
            />
          ))}
        </div>
      </section>

      {state && 'error' in state && (
        <p role="alert" className="mb-3 text-sm" style={{ color: 'oklch(58% 0.20 25)' }}>
          {t(state.error)}
        </p>
      )}
      {state && 'saved' in state && (
        <p role="status" className="mb-3 text-sm font-semibold" style={{ color: COLORS.stateKnown }}>
          {t('common_saved')}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="font-jakarta"
        style={{ ...authButtonStyle(accentBase(activeLang)), width: 'auto', padding: '12px 28px' }}
      >
        {pending ? t('common_saving') : t('common_save_changes')}
      </button>
    </form>
  )
}
