// Parte data/dict/*.json en public/dict/<nombre>/<n>.json para publicar en Cloudflare.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { SHARDS, shardOf } from '../lib/dictionary/shard.ts'

const source = new URL('../data/dict/', import.meta.url)
const target = new URL('../public/dict/', import.meta.url)
rmSync(target, { recursive: true, force: true })
for (const file of readdirSync(source).filter((f) => f.endsWith('.json'))) {
  const name = file.slice(0, -5)
  const shards = Array.from({ length: SHARDS }, () => [])
  for (const entry of Object.entries(JSON.parse(readFileSync(new URL(file, source), 'utf8')))) shards[shardOf(entry[0])].push(entry)
  mkdirSync(new URL(`${name}/`, target), { recursive: true })
  shards.forEach((part, n) => writeFileSync(new URL(`${name}/${n}.json`, target), JSON.stringify(Object.fromEntries(part))))
  console.log(name, 'listo')
}
