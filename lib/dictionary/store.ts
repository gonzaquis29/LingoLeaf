import { SHARDS, shardOf } from './shard'

// En tu computadora se lee el diccionario entero de data/dict. En Cloudflare no hay disco ni
// memoria para eso: se piden solo los trozos de public/dict donde están las palabras buscadas.
const onCloudflare = typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers'
const cache = new Map<string, Promise<Record<string, unknown> | undefined>>()

async function readLocal(name: string) {
  const { readFile } = await import('node:fs/promises')
  const path = await import('node:path')
  return JSON.parse(await readFile(path.join(process.cwd(), 'data', 'dict', `${name}.json`), 'utf8'))
}

async function readShard(name: string, shard: number) {
  const { getCloudflareContext } = await import('@opennextjs/cloudflare')
  const assets = (getCloudflareContext().env as { ASSETS: { fetch(url: string): Promise<Response> } }).ASSETS
  const res = await assets.fetch(`https://assets.local/dict/${name}/${shard % SHARDS}.json`)
  return res.ok ? ((await res.json()) as Record<string, unknown>) : undefined
}

function cached(id: string, load: () => Promise<Record<string, unknown> | undefined>) {
  let found = cache.get(id)
  if (!found) {
    found = load().catch(() => {
      cache.delete(id)
      return undefined
    })
    cache.set(id, found)
  }
  return found
}

// Devuelve un objeto que contiene (al menos) las claves pedidas que existan en el diccionario.
export async function entries<T>(name: string, keys: string[]): Promise<Record<string, T> | undefined> {
  if (!onCloudflare) return (await cached(name, () => readLocal(name))) as Record<string, T> | undefined
  const shards = [...new Set(keys.map(shardOf))]
  const parts = await Promise.all(shards.map((n) => cached(`${name}/${n}`, () => readShard(name, n))))
  return Object.assign({}, ...parts)
}
