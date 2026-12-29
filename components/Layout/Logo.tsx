export function Logo({ size = 28, light }: { size?: number; light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-extrabold" style={{ color: light ? '#fff' : 'var(--accent)', fontSize: size * 0.75 }}>
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 4C25 8 27 18 16 28C5 18 7 8 16 4Z" fill={light ? '#d8f46a' : '#0e5a45'} />
        <path d="M16 9V24M16 15L11 11M16 21L21 17" stroke={light ? '#0e5a45' : '#fff'} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      LingoLeaf
    </span>
  )
}
