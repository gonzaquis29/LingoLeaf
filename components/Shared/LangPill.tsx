import type { CSSProperties } from 'react'
import type { Language } from '@/types'

// Marcado en tinta neutra para todos los idiomas: cinco colores a la vez se leían como un arcoíris.
// Sin background/border/color acá a propósito: un inline style le gana a cualquier clase de
// Tailwind (incluida la variante has-checked:), así que esas tres viven en className para poder
// competir en el mismo nivel que el estado "marcado" — ver abajo.
const pillStyle: CSSProperties = {
  padding: '10px 16px',
  borderRadius: 100,
  fontSize: 13.5,
  fontWeight: 600,
  cursor: 'pointer',
}

export function LangPill({
  inputType,
  name,
  value,
  label,
  flag,
  defaultChecked,
  onChange,
}: {
  inputType: 'radio' | 'checkbox'
  name: string
  value: Language
  label: string
  flag: string
  defaultChecked?: boolean
  onChange?: () => void
}) {
  return (
    <label
      style={pillStyle}
      className="border border-[rgba(30,42,32,0.16)] bg-white text-[#14181C] has-checked:border-transparent has-checked:bg-[#14181C] has-checked:text-white"
    >
      <input type={inputType} name={name} value={value} defaultChecked={defaultChecked} onChange={onChange} className="sr-only" />
      {flag} · {label}
    </label>
  )
}
