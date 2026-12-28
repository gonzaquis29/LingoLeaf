import type { ReactNode } from 'react'
import { COLORS, CARD_RADIUS, accentSoft } from '@/lib/theme'

export function AuthCard({
  children,
  step,
  totalSteps,
}: {
  children: ReactNode
  step?: number
  totalSteps?: number
}) {
  return (
    <main
      className="relative flex min-h-screen flex-1 flex-col items-center justify-center gap-6 overflow-hidden px-4 py-10"
      style={{ background: `radial-gradient(90% 55% at 50% 0%, ${accentSoft()} 0%, #FFFFFF 75%)` }}
    >
      <div className="relative z-10 flex items-center gap-2.5">
        <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 4C25 8 27 18 16 28C5 18 7 8 16 4Z" fill="#14181C" />
          <path d="M16 9V24M16 15L11 11M16 21L21 17" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <span className="font-jakarta text-[22px] font-extrabold" style={{ color: COLORS.ink }}>
          LingoLeaf
        </span>
      </div>
      <div
        className="relative z-10 w-[440px] max-w-full px-6 py-8 sm:px-9 sm:py-10"
        style={{
          background: COLORS.creamCard,
          borderRadius: CARD_RADIUS,
          boxShadow: '0 20px 50px rgba(20,24,28,0.12)',
        }}
      >
        {step !== undefined && totalSteps !== undefined && (
          <div className="mb-6 flex gap-1.5">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className="h-1.5 flex-1 rounded-full"
                style={{ background: i < step ? COLORS.mossMid : 'rgba(20,24,28,0.12)' }}
              />
            ))}
          </div>
        )}
        {children}
      </div>
    </main>
  )
}
