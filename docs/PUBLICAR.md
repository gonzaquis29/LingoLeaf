# Publicar LingoLeaf en Cloudflare

No hace falta pasar claves a nadie: se escriben en el panel de Cloudflare.

1. Entra a https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Import a repository** y conecta GitHub.
2. Elige `gonzaquis29/lingoleaf`. Nombre del proyecto: `lingoleaf`.
3. Build command: `npm run build:cf` · Deploy command: `npx wrangler deploy`.
4. En las variables de compilación (**Build variables**, puede estar en *Advanced settings*) agrega
   estas dos; sus valores están en tu archivo `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   No agregues `SUPABASE_SERVICE_ROLE_KEY`: la app ya no la usa.
5. **Save and Deploy**. Este primer intento puede fallar porque usa la rama `main`, que es antigua.
6. En el proyecto: **Settings → Build → Branch control**, rama de producción `claude/project-thread-dtuk0l`.
   Avísame y subo un cambio para que se publique. La dirección será https://lingoleaf.portalpre.workers.dev
7. En Supabase → **Authentication** → **URL Configuration**: pon esa dirección en **Site URL** y agrega
   `https://lingoleaf.portalpre.workers.dev/**` en **Redirect URLs**.
8. En Supabase → **SQL Editor**, pega y ejecuta `supabase/aplicar_en_supabase.sql` si aún no lo hiciste (es el único archivo SQL, se puede repetir sin duplicar):
   cierra permisos que estaban demasiado abiertos.

Cada cambio que se suba a esa rama se publica solo.
