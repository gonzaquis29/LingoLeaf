// Convierte content/photos/<id>.jpg a WebP de 160, 480 y 960 px en public/photos. Uso: node scripts/build-photos.mjs
import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import sharp from 'sharp'

mkdirSync('public/photos', { recursive: true })
for (const name of readdirSync('content/photos').filter((n) => n.endsWith('.jpg'))) {
  for (const width of [160, 480, 960]) {
    const out = `public/photos/${name.replace('.jpg', '')}-${width}.webp`
    if (!existsSync(out)) await sharp(`content/photos/${name}`).resize({ width }).webp({ quality: width === 960 ? 72 : 76 }).toFile(out)
  }
}
