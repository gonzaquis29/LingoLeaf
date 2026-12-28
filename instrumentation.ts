// Se ejecuta una vez al arrancar el servidor.
export async function register() {
  // En Cloudflare las conexiones las gestiona la plataforma.
  if (process.env.NEXT_RUNTIME !== 'nodejs' || navigator.userAgent === 'Cloudflare-Workers') return

  // Node cierra las conexiones a los 4 s sin uso, y reconectar con Supabase (en São Paulo) cuesta
  // unos 300 ms por consulta. Reutilizarlas la deja en unos 35 ms.
  try {
    await fetch('data:,') // hace que Node cree su agente por defecto
    const key = Symbol.for('undici.globalDispatcher.1')
    const registry = globalThis as unknown as Record<symbol, { constructor: new (options: object) => object }>
    const Agent = registry[key]?.constructor
    if (Agent) registry[key] = new Agent({ keepAliveTimeout: 120_000, keepAliveMaxTimeout: 120_000 }) as never
  } catch {
    // Si una versión futura de Node cambia esto, la app sigue funcionando, solo más lenta.
  }
}
