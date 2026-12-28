# Publicar LingoLeaf en Cloudflare

No hace falta pasar claves a nadie: se escriben en el panel de Cloudflare.

1. Entra a https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Import a repository** y conecta GitHub.
2. Elige `gonzaquis29/lingoleaf`. Nombre del proyecto: `lingoleaf`.
3. Rama de producción: `claude/project-thread-dtuk0l`.
4. Build command: `npm run build:cf` · Deploy command: `npx wrangler deploy`.
5. En **Build variables** agrega (los valores están en tu archivo `.env.local`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   No agregues `SUPABASE_SERVICE_ROLE_KEY`: la app ya no la usa.
6. **Deploy**. La dirección será https://lingoleaf.portalpre.workers.dev
7. En Supabase → **Authentication** → **URL Configuration**: pon esa dirección en **Site URL** y agrega
   `https://lingoleaf.portalpre.workers.dev/**` en **Redirect URLs**.
8. En Supabase → **SQL Editor**, pega y ejecuta `supabase/aplicar_en_supabase.sql` si aún no lo hiciste:
   cierra permisos que estaban demasiado abiertos.

Cada cambio que se suba a esa rama se publica solo.
