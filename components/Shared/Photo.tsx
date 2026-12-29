import type { CSSProperties } from 'react'

const LOCAL = /^\/photos\/(\d+)\.jpg$/

// Foto en WebP y al tamaño que hace falta (scripts/build-photos.mjs). Las portadas que sube el usuario van tal cual.
export function Photo({ src, alt = '', sizes = '100vw', eager, className, style }: { src: string; alt?: string; sizes?: string; eager?: boolean; className?: string; style?: CSSProperties }) {
  const id = src.match(LOCAL)?.[1]
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={id ? `/photos/${id}-960.webp` : src}
      srcSet={id ? [160, 480, 960].map((w) => `/photos/${id}-${w}.webp ${w}w`).join(', ') : undefined}
      sizes={id ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  )
}
