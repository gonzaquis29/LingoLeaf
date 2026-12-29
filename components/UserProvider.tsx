'use client'

import { createContext, useContext, type ReactNode } from 'react'

const Initial = createContext('')

export function UserProvider({ initial, children }: { initial: string; children: ReactNode }) {
  return <Initial value={initial}>{children}</Initial>
}

// Primera letra del correo, para el avatar de la cabecera.
export const useUserInitial = () => useContext(Initial)
