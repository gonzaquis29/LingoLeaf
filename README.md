# LingoLeaf

Francés, chino e inglés para hispanohablantes: lecciones, lecturas en las que se toca cada palabra y repaso espaciado.
Next.js, Supabase y Cloudflare Workers.

## En tu computadora

1. `npm install`
2. `.env.local` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase → Project Settings → API).
3. `npm run dev` y abre http://localhost:3000

`npm run check` revisa tipos, estilo y pruebas. `npm run build` compila.

## Base de datos

- Proyecto de Supabase vacío: ejecuta `supabase/base_nueva.sql`.
- Proyecto que ya tiene LingoLeaf con la v8: ejecuta `supabase/migration_v9.sql`. Se puede repetir sin duplicar nada.

Los dos se generan con `npm run sql` a partir de `supabase/partes` y `content/`. No se editan a mano.

## Contenido

| Qué | Dónde se escribe | Cómo se aplica |
| --- | --- | --- |
| Lecciones | `content/course/{fr,zh,en}.txt` | `node scripts/build-content.mjs` |
| Frase de ejemplo por palabra | `content/course/frases.txt` | igual |
| Prácticas con tiempo | `content/course/exams.txt` | igual |
| Voces de personas (Tatoeba) | `content/course/voices.json` y `public/audio` | igual |
| Lecturas | `content/*.mjs` | `npm run sql` y ejecutar el SQL |
| Fotos | `content/photos/<id de Pexels>.jpg` y `lib/photos.ts` | `node scripts/build-photos.mjs` |

Licencias de terceros: `data/dict/LICENCIAS.md` y la página `/creditos`.

## Publicar

Ver `docs/PUBLICAR.md`.
