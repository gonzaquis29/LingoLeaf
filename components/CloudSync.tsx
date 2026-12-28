'use client'

import { useEffect } from 'react'
import { loadProgress, saveProgressKey } from '@/app/actions/course'
import { writeRaw } from '@/lib/localStore'

const isProgress = (key: string) => /^lf-(mistakes|course-done|level-|exam|step-|lesson-day|best-)/.test(key)
const OWNER = 'lf-owner'

// Al entrar, junta el progreso del curso de este navegador con el de la cuenta.
export function CloudSync() {
  useEffect(() => {
    void loadProgress()
      .then((cloud) => {
        if (!cloud) return
        const owner = localStorage.getItem(OWNER)
        // Otra cuenta en el mismo navegador: su progreso no se mezcla con el tuyo.
        if (owner && owner !== cloud.userId) Object.keys(localStorage).filter(isProgress).forEach((k) => localStorage.removeItem(k))
        const keys = Object.keys(localStorage).filter(isProgress)
        localStorage.setItem(OWNER, cloud.userId)
        for (const [key, value] of Object.entries(cloud.rows)) {
          const local = localStorage.getItem(key)
          if (key === 'lf-course-done' && local && local !== value) {
            writeRaw(key, [...new Set([...local.split(','), ...value.split(',')])].filter(Boolean).join(','))
          } else writeRaw(key, value, false)
        }
        for (const key of keys) if (!(key in cloud.rows)) void saveProgressKey(key, localStorage.getItem(key) ?? '')
      })
      .catch(() => {})
  }, [])
  return null
}
