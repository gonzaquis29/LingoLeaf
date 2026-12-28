// Devuelve los índices 0..n-1 mezclados de forma estable según la semilla (el id de la pregunta), para
// que la respuesta correcta no caiga siempre en la primera posición.
export function shuffledOrder(seed: string, n: number): number[] {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const order = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822519) + i
    const j = (h >>> 0) % (i + 1)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}
