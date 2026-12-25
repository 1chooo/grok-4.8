import { useEffect, useRef } from 'react'

interface SnowdriftProps {
  enabled: boolean
}

const BAYER_8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
].map((row) => row.map((value) => (value + 0.5) / 64))

const STOPS = [
  { t: 0, r: 71, g: 85, b: 105 },
  { t: 0.46, r: 203, g: 213, b: 225 },
  { t: 1, r: 255, g: 255, b: 255 },
] as const

const FPS = 28
const FRAME_MS = 1000 / FPS

export function Snowdrift({ enabled }: SnowdriftProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!enabled) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')

    let raf = 0
    let running = true
    let lastFrame = 0
    let cssWidth = 0
    let cssHeight = 0
    let dpr = 1
    let dot = 2
    let pointerX = -9999
    let pointerY = -9999
    let pointerOn = false

    const ridge = (x: number, time: number) => {
      const nx = cssWidth === 0 ? 0 : x / cssWidth
      return (
        0.34 +
        0.1 * Math.sin(nx * Math.PI * 2.15 + time * 0.28) +
        0.055 * Math.sin(nx * Math.PI * 4.7 - time * 0.19) +
        0.028 * Math.sin(nx * Math.PI * 8.6 + time * 0.41)
      )
    }

    const colorFor = (brightness: number) => {
      const t = Math.min(1, Math.max(0, brightness))
      const next = STOPS.find((stop) => t <= stop.t) ?? STOPS[STOPS.length - 1]
      const prev = [...STOPS].reverse().find((stop) => t >= stop.t) ?? STOPS[0]
      const span = next.t - prev.t || 1
      const mix = (t - prev.t) / span
      return {
        r: Math.round(prev.r + (next.r - prev.r) * mix),
        g: Math.round(prev.g + (next.g - prev.g) * mix),
        b: Math.round(prev.b + (next.b - prev.b) * mix),
      }
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cssWidth = window.innerWidth
      cssHeight = canvas.getBoundingClientRect().height || 96
      canvas.width = Math.max(1, Math.round(cssWidth * dpr))
      canvas.height = Math.max(1, Math.round(cssHeight * dpr))
      canvas.style.width = `${cssWidth}px`
      canvas.style.height = `${cssHeight}px`
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.imageSmoothingEnabled = false
      const cssDot = cssWidth < 640 ? 2 : 2
      dot = Math.max(1, Math.round(cssDot * dpr))
    }

    const draw = (time: number) => {
      const width = canvas.width
      const height = canvas.height
      ctx.clearRect(0, 0, width, height)

      const cols = Math.ceil(width / dot)
      const rows = Math.ceil(height / dot)
      const animate = !motion.matches
      const t = animate ? time * 0.001 : 0
      const glow = pointerOn && finePointer.matches

      for (let row = 0; row < rows; row += 1) {
        const y = row * dot
        const cssY = y / dpr
        const fromBottom = 1 - cssY / cssHeight

        for (let col = 0; col < cols; col += 1) {
          const x = col * dot
          const cssX = x / dpr
          const crest = ridge(cssX, t)
          const above = crest - fromBottom
          let field = 0

          if (above <= 0) {
            field = Math.min(1, 0.18 + fromBottom * 0.95)
          } else if (above < 0.22) {
            field = (1 - above / 0.22) * 0.34
          }

          if (field <= 0.02) continue

          if (glow) {
            const dx = cssX - pointerX
            const dy = cssY - pointerY
            const dist = Math.hypot(dx, dy)
            if (dist < 120) field = Math.min(1, field + (1 - dist / 120) * 0.28)
          }

          const threshold = BAYER_8[row % 8][col % 8]
          if (field < threshold) continue

          const { r, g, b } = colorFor(field)
          const alpha = Math.round(70 + field * 170)
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha / 255})`
          ctx.fillRect(x, y, dot, dot)
        }
      }
    }

    const loop = (now: number) => {
      if (!running) return
      if (now - lastFrame >= FRAME_MS) {
        lastFrame = now
        draw(now)
      }
      if (!motion.matches) raf = window.requestAnimationFrame(loop)
    }

    const onPointer = (event: PointerEvent) => {
      if (!finePointer.matches) return
      const rect = canvas.getBoundingClientRect()
      pointerX = event.clientX
      pointerY = event.clientY - rect.top
      pointerOn = event.clientY >= rect.top - 24
    }

    const onPointerLeave = () => {
      pointerOn = false
    }

    const onResize = () => {
      resize()
      draw(performance.now())
    }

    const onMotion = () => {
      window.cancelAnimationFrame(raf)
      draw(performance.now())
      if (!motion.matches) raf = window.requestAnimationFrame(loop)
    }

    resize()
    draw(performance.now())
    if (!motion.matches) raf = window.requestAnimationFrame(loop)

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    motion.addEventListener('change', onMotion)

    return () => {
      running = false
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerleave', onPointerLeave)
      motion.removeEventListener('change', onMotion)
    }
  }, [enabled])

  if (!enabled) return null

  return <canvas ref={canvasRef} className="snowdrift" aria-hidden />
}
