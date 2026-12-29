'use client'

import { useEffect } from 'react'

export function ForgetDevice() {
  useEffect(() => {
    Object.keys(localStorage).filter((k) => k.startsWith('lf-')).forEach((k) => localStorage.removeItem(k))
  }, [])
  return null
}
