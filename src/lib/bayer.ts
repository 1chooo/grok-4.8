export const BAYER_8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
].map((row) => row.map((value) => (value + 0.5) / 64))

export const DITHER_STOPS = [
  { t: 0, r: 71, g: 85, b: 105 },
  { t: 0.46, r: 203, g: 213, b: 225 },
  { t: 1, r: 255, g: 255, b: 255 },
] as const

export function ditherColor(brightness: number) {
  const t = Math.min(1, Math.max(0, brightness))
  const next = DITHER_STOPS.find((stop) => t <= stop.t) ?? DITHER_STOPS[DITHER_STOPS.length - 1]
  const prev = [...DITHER_STOPS].reverse().find((stop) => t >= stop.t) ?? DITHER_STOPS[0]
  const span = next.t - prev.t || 1
  const mix = (t - prev.t) / span
  return {
    r: Math.round(prev.r + (next.r - prev.r) * mix),
    g: Math.round(prev.g + (next.g - prev.g) * mix),
    b: Math.round(prev.b + (next.b - prev.b) * mix),
  }
}

export function fade(t: number) {
  return t * t * (3 - 2 * t)
}

export function hash2(x: number, y: number) {
  let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

export function valueNoise(x: number, y: number) {
  const x0 = Math.floor(x)
  const y0 = Math.floor(y)
  const fx = fade(x - x0)
  const fy = fade(y - y0)
  const v00 = hash2(x0, y0)
  const v10 = hash2(x0 + 1, y0)
  const v01 = hash2(x0, y0 + 1)
  const v11 = hash2(x0 + 1, y0 + 1)
  const ix0 = v00 + (v10 - v00) * fx
  const ix1 = v01 + (v11 - v01) * fx
  return ix0 + (ix1 - ix0) * fy
}

export function fbm(x: number, y: number) {
  let sum = 0
  let amp = 0.5
  let px = x
  let py = y
  for (let octave = 0; octave < 3; octave += 1) {
    sum += amp * valueNoise(px, py)
    const nx = px * 0.8 - py * 0.6
    const ny = px * 0.6 + py * 0.8
    px = nx * 2.03 + 11.7
    py = ny * 2.03 + 5.3
    amp *= 0.5
  }
  return sum
}

export function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

export function easeToward(from: number, to: number, rate: number, dt: number) {
  return from + (to - from) * (1 - Math.exp(-rate * dt))
}
