# Publicar LingoLeaf

## 1. Base de datos (Supabase)

1. Haz una copia antes de tocar nada: **Database → Backups**. En el plan gratuito no hay copias automáticas y el proyecto se pausa tras 7 días sin uso; para vender hace falta el plan de pago.
2. **SQL Editor**: pega y ejecuta `supabase/migration_v9.sql`. Se puede repetir. No vuelvas a usar `aplicar_en_supabase.sql`: ya no existe.
3. **Authentication → URL Configuration**: pon tu dirección en **Site URL** y agrega `https://TU-DIRECCION/**` en **Redirect URLs**.
4. **Authentication → Sign In / Providers → Email**: deja activado **Confirm email**, contraseña mínima de 8.
5. **Authentication → Emails → SMTP**: conecta un servicio de correo propio con tu dominio. El de Supabase envía muy pocos por hora y es solo para pruebas.
6. **Authentication → Attack Protection**: captcha si aparecen registros falsos (requiere un cambio en la app; avísame).

Textos sugeridos para **Authentication → Emails → Templates**:

- *Confirm signup*. Asunto: `Confirma tu correo en LingoLeaf`. Texto: `<p>Hola:</p><p>Para empezar a estudiar, confirma tu correo:</p><p><a href="{{ .ConfirmationURL }}">Confirmar mi correo</a></p><p>Si no creaste esta cuenta, ignora este mensaje.</p>`
- *Reset password*. Asunto: `Cambia tu contraseña de LingoLeaf`. Texto: `<p>Hola:</p><p>Abre este enlace en el mismo navegador donde lo pediste:</p><p><a href="{{ .ConfirmationURL }}">Cambiar mi contraseña</a></p><p>Si no lo pediste, tu contraseña sigue igual.</p>`
- *Change email address*. Asunto: `Confirma tu nuevo correo`. Texto: `<p>Confirma el cambio de correo:</p><p><a href="{{ .ConfirmationURL }}">Confirmar</a></p>`

## 2. Sitio (Cloudflare)

Las claves se escriben en el panel de Cloudflare, no se le pasan a nadie.

1. https://dash.cloudflare.com → **Workers & Pages → Create → Import a repository** → `gonzaquis29/LingoLeaf`.
2. Build command: `npm run build:cf`. Deploy command: `npx wrangler deploy`.
3. **Settings → Build → Branch control**: la rama que quieras publicar.
4. **Build variables**. Se leen al compilar, así que después de cambiarlas hay que volver a publicar:

| Variable | Para qué |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Conexión con tu base (están en tu `.env.local`) |
| `NEXT_PUBLIC_SITE_URL` | Dirección pública, por ejemplo `https://lingoleaf.pe` |
| `LEGAL_OWNER`, `LEGAL_RUC`, `LEGAL_ADDRESS` | Titular, RUC y domicilio que salen en las páginas legales |
| `CONTACT_EMAIL` | Correo de contacto que verá la gente |

   No agregues `SUPABASE_SERVICE_ROLE_KEY`: la app no la usa.
5. Repite las cuatro últimas en **Settings → Variables and Secrets**, porque el Libro de Reclamaciones se arma en cada visita.

## 3. Antes de cobrar

- Completa los datos del titular. Mientras falten, las páginas legales dicen que están pendientes.
- Que un abogado revise `/terminos`, `/privacidad`, `/reembolsos` y `/reclamaciones`. Son borradores.
- Revisa los reclamos: Supabase → **Table Editor → complaints**. El plazo para responder es de 15 días hábiles.
- Revisa los errores que vio la gente: **Table Editor → app_errors**.
- Conecta el cobro. Hoy la app no cobra nada.
