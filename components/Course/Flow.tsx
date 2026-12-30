'use client'

import { createContext, useContext } from 'react'

// Cada ejercicio de la lección avisa cuando se completó, y el botón de abajo deja de decir «Saltar».
const Flow = createContext<() => void>(() => {})
export const FlowPart = Flow.Provider
export const useCompleted = () => useContext(Flow)
