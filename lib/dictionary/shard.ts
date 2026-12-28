// Reparto de cada diccionario en trozos pequeños. Lo usan el servidor y scripts/shard-dictionaries.mjs.
export const SHARDS = 256

export function shardOf(key: string): number {
  let hash = 0
  for (let i = 0; i < key.length; i++) hash = (Math.imul(hash, 31) + key.charCodeAt(i)) >>> 0
  return hash % SHARDS
}
