import { lookup } from 'node:dns'
import http from 'node:http'
import https from 'node:https'
import { BlockList, isIP, type LookupFunction } from 'node:net'

// Descarga de una página que pide el usuario sin permitir que el servidor toque direcciones internas.
const blocked = new BlockList()
for (const [ip, bits] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12],
  ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3],
] as const) blocked.addSubnet(ip, bits, 'ipv4')
for (const [ip, bits] of [['::', 127], ['64:ff9b::', 96], ['2002::', 16], ['fc00::', 7], ['fe80::', 10], ['ff00::', 8]] as const) {
  blocked.addSubnet(ip, bits, 'ipv6')
}

export function isPrivateAddress(address: string): boolean {
  const family = isIP(address)
  if (!family) return true
  return blocked.check(address, family === 4 ? 'ipv4' : 'ipv6')
}

// Se valida la dirección que realmente se va a usar (no una consulta previa), así que un dominio
// que cambie de IP entre la comprobación y la conexión tampoco pasa.
const safeLookup: LookupFunction = (hostname, options, callback) => {
  lookup(hostname, { ...options, all: true }, (error, addresses) => {
    if (error) return callback(error, '', 4)
    if (!addresses.length || addresses.some((a) => isPrivateAddress(a.address))) {
      return callback(new Error('blocked address'), '', 4)
    }
    if (options.all) return (callback as unknown as (e: null, a: typeof addresses) => void)(null, addresses)
    callback(null, addresses[0].address, addresses[0].family)
  })
}

const MAX_BYTES = 8 * 1024 * 1024
const USER_AGENT = 'Mozilla/5.0 (compatible; LingoleafBot/1.0)'

async function fetchFromWorker(start: URL, redirects: number): Promise<string> {
  const response = await fetch(start, { redirect: 'manual', signal: AbortSignal.timeout(10000), headers: { 'User-Agent': USER_AGENT, Accept: 'text/html' } })
  const location = response.headers.get('location')
  if (response.status >= 300 && response.status < 400 && location) {
    if (!redirects) throw new Error('too many redirects')
    return fetchPublicPage(new URL(location, start), redirects - 1)
  }
  const type = response.headers.get('content-type') ?? ''
  if (response.status !== 200 || !/text\/html|text\/plain|xhtml/i.test(type) || !response.body) throw new Error('not a page')
  const chunks: Uint8Array[] = []
  let size = 0
  for await (const chunk of response.body as unknown as AsyncIterable<Uint8Array>) {
    size += chunk.length
    if (size > MAX_BYTES) throw new Error('too large')
    chunks.push(chunk)
  }
  return decode(Buffer.concat(chunks), type)
}

function decode(body: Buffer, type: string): string {
  const charset = type.match(/charset=["']?([\w-]+)/i)?.[1] ?? body.subarray(0, 2048).toString('latin1').match(/<meta[^>]+charset=["']?([\w-]+)/i)?.[1] ?? 'utf-8'
  try {
    return new TextDecoder(charset).decode(body)
  } catch {
    return new TextDecoder().decode(body)
  }
}

export async function fetchPublicPage(start: URL, redirects = 3): Promise<string> {
  if (!['http:', 'https:'].includes(start.protocol)) throw new Error('protocol')
  const host = start.hostname.replace(/^\[|\]$/g, '')
  if (isIP(host) && isPrivateAddress(host)) throw new Error('blocked address')

  // En Cloudflare no existe el cliente http de Node; su fetch no alcanza redes privadas.
  if (typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers') return fetchFromWorker(start, redirects)

  const response = await new Promise<http.IncomingMessage>((resolve, reject) => {
    const client = start.protocol === 'https:' ? https : http
    client
      .get(start, { lookup: safeLookup, signal: AbortSignal.timeout(10000), headers: { 'User-Agent': USER_AGENT, Accept: 'text/html' } }, resolve)
      .on('error', reject)
  })

  const status = response.statusCode ?? 0
  if (status >= 300 && status < 400 && response.headers.location) {
    response.destroy()
    if (!redirects) throw new Error('too many redirects')
    return fetchPublicPage(new URL(response.headers.location, start), redirects - 1)
  }
  const type = response.headers['content-type'] ?? ''
  if (status !== 200 || !/text\/html|text\/plain|xhtml/i.test(type)) {
    response.destroy()
    throw new Error('not a page')
  }

  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of response) {
    size += chunk.length
    if (size > MAX_BYTES) {
      response.destroy()
      throw new Error('too large')
    }
    chunks.push(chunk)
  }
  return decode(Buffer.concat(chunks), type)
}
