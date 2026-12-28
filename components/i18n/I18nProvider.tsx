'use client'

import { createContext, useContext } from 'react'
import { t as translate, type TVars } from '@/lib/i18n/t'
import type { DictKey, UiLang } from '@/lib/i18n/dict'

const UiLangContext = createContext<UiLang>('es')
const UserInitialContext = createContext<string>('')

export function I18nProvider({
  uiLang,
  userInitial = '',
  children,
}: {
  uiLang: UiLang
  userInitial?: string
  children: React.ReactNode
}) {
  return (
    <UiLangContext.Provider value={uiLang}>
      <UserInitialContext.Provider value={userInitial}>{children}</UserInitialContext.Provider>
    </UiLangContext.Provider>
  )
}

// Inicial del usuario para el avatar del header (primera letra del email).
export function useUserInitial() {
  return useContext(UserInitialContext)
}

// Idioma actual de la interfaz, para quien necesite más que traducir una clave (nombres de idiomas, formatos).
export function useUiLang() {
  return useContext(UiLangContext)
}

// Hook para Client Components — los Server Components llaman a t(key, uiLang) directo,
// ya que no pueden usar Context.
export function useT() {
  const uiLang = useContext(UiLangContext)
  return (key: DictKey, vars?: TVars) => translate(key, uiLang, vars)
}
