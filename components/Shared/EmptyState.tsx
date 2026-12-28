import Link from 'next/link'
import { CoverScene, coverSceneFor } from '@/components/Library/CoverScenes'
import { COLORS, CARD_RADIUS } from '@/lib/theme'

// Pantalla vacía como invitación a actuar: una escena ilustrada, qué falta y el siguiente paso.
export function EmptyState({
  scene,
  title,
  hint,
  href,
  cta,
  accent,
}: {
  scene: string
  title: string
  hint: string
  href: string
  cta: string
  accent: string
}) {
  const art = coverSceneFor(scene)
  return (
    <div
      className="mx-auto flex max-w-[460px] flex-col items-center px-6 py-10 text-center"
      style={{ background: COLORS.creamCard, borderRadius: CARD_RADIUS, border: '1px solid rgba(20,24,28,0.08)' }}
    >
      {art && (
        <div
          className="mb-5 h-[110px] w-[170px] overflow-hidden"
          style={{ borderRadius: 16, transform: 'rotate(-3deg)', boxShadow: '0 8px 20px rgba(20,24,28,0.16)', border: '4px solid #fff' }}
        >
          <CoverScene art={art} />
        </div>
      )}
      <h2 className="font-jakarta mb-1.5" style={{ fontSize: 19, fontWeight: 800, color: COLORS.ink }}>
        {title}
      </h2>
      <p className="mb-5 text-sm" style={{ color: COLORS.muted }}>
        {hint}
      </p>
      <Link href={href} className="lf-tap font-jakarta rounded-full px-6 py-3 text-sm font-bold text-white" style={{ background: accent }}>
        {cta}
      </Link>
    </div>
  )
}
