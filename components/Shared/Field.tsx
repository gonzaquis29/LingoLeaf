import type { ComponentProps, ReactNode } from 'react'

const box = 'lf-option mt-1 block w-full px-4 py-3 text-base font-normal'

export function Field({ label, hint, className, ...input }: { label: string; hint?: string } & ComponentProps<'input'>) {
  return (
    <label className={`block text-sm font-bold ${className ?? ''}`}>
      {label}
      <input {...input} className={box} />
      {hint && <span className="mt-1 block text-xs font-normal" style={{ color: 'var(--muted)' }}>{hint}</span>}
    </label>
  )
}

export function TextArea({ label, ...input }: { label: string } & ComponentProps<'textarea'>) {
  return <label className="block text-sm font-bold">{label}<textarea {...input} className={box} /></label>
}

export function Select({ label, children, ...input }: { label: string; children: ReactNode } & ComponentProps<'select'>) {
  return <label className="block flex-1 text-sm font-bold">{label}<select {...input} className={box}>{children}</select></label>
}

export function FormError({ children }: { children?: ReactNode }) {
  return children ? <p role="alert" className="text-sm font-semibold" style={{ color: 'var(--danger)' }}>{children}</p> : null
}
