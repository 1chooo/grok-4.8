import { useEffect, useRef } from 'react'
import { BAYER_8, easeToward, fbm, smoothstep } from '../lib/bayer'

const FPS = 30
const FRAME_MS = 1000 / FPS
const POINTER_EASE = 7
const GLOW_EASE = 5
const FIELD_STEP = 12

const COLOR_LUT = Array.from({ length: 256 }, (_, index) => {
  const t = index / 255
  if (t <= 0.46) {
    const mix = t / 0.46
    return {
      r: Math.round(71 + (203 - 71) * mix),
      g: Math.round(85 + (213 - 85) * mix),
      b: Math.round(105 + (225 - 105) * mix),
    }
  }
  const mix = (t - 0.46) / 0.54
  return {
    r: Math.round(203 + (255 - 203) * mix),
    g: Math.round(213 + (255 - 213) * mix),
    b: Math.round(225 + (255 - 225) * mix),
  }
})

export function HeroDither() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    if (!canvas || !host) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let raf = 0
    let running = true
    let visible = true
    let lastFrame = 0
    let lastTick = 0
    let cssWidth = 0
    let cssHeight = 0
    let dpr = 1
    let dot = 2
    let image: ImageData | null = null
    let pixels: Uint32Array | null = null
    let fieldGrid = new Float32Array(0)
    let gridW = 0
    let gridH = 0

    let pointerTargetX = 0
    let pointerTargetY = 0
    let pointerX = 0
    let pointerY = 0
    let pointerOn = false
    let pointerGlow = 0
    let pointerClientX = 0
    let pointerClientY = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = host.getBoundingClientRect()
      cssWidth = Math.max(1, rect.width)
      cssHeight = Math.max(1, rect.height)
      canvas.width = Math.max(1, Math.round(cssWidth * dpr))
      canvas.height = Math.max(1, Math.round(cssHeight * dpr))
      canvas.style.width = `${cssWidth}px`
      canvas.style.height = `${cssHeight}px`
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.imageSmoothingEnabled = false
      dot = Math.max(1, Math.round(2 * dpr))
      image = ctx.createImageData(canvas.width, canvas.height)
      pixels = new Uint32Array(image.data.buffer)
      gridW = Math.ceil(cssWidth / FIELD_STEP) + 1
      gridH = Math.ceil(cssHeight / FIELD_STEP) + 1
      fieldGrid = new Float32Array(gridW * gridH)
    }

    const stamp = (
      x: number,
      y: number,
      size: number,
      r: number,
      g: number,
      b: number,
      a: number,
    ) => {
      if (!pixels) return
      const width = canvas.width
      const height = canvas.height
      const packed = ((a & 255) << 24) | ((b & 255) << 16) | ((g & 255) << 8) | (r & 255)
      const maxY = Math.min(height, y + size)
      const maxX = Math.min(width, x + size)
      for (let py = y; py < maxY; py += 1) {
        const row = py * width
        for (let px = x; px < maxX; px += 1) {
          pixels[row + px] = packed
        }
      }
    }

    const buildField = (t: number) => {
      for (let gy = 0; gy < gridH; gy += 1) {
        const cssY = gy * FIELD_STEP
        const ny = cssHeight === 0 ? 0 : cssY / cssHeight
        for (let gx = 0; gx < gridW; gx += 1) {
          const cssX = gx * FIELD_STEP
          const nx = cssWidth === 0 ? 0 : cssX / cssWidth
          const clouds = fbm(cssX / 210 + t * 0.03, cssY / 210 - t * 0.014)
          const grain = fbm(cssX / 78 - t * 0.02, cssY / 78 + t * 0.01)
          let field =
            smoothstep(0.3, 0.78, clouds) * (0.34 + 0.42 * grain) * 0.72
          const edge = Math.hypot((nx - 0.5) * 1.18, (ny - 0.48) * 1.05)
          field *= 0.28 + 0.72 * smoothstep(0.18, 0.62, edge)
          field += (1 - ny) * 0.08 + Math.max(0, ny - 0.72) * 0.22
          fieldGrid[gy * gridW + gx] = field
        }
      }
    }

    const sampleField = (cssX: number, cssY: number) => {
      const gx = cssX / FIELD_STEP
      const gy = cssY / FIELD_STEP
      const x0 = Math.min(gridW - 2, Math.max(0, Math.floor(gx)))
      const y0 = Math.min(gridH - 2, Math.max(0, Math.floor(gy)))
      const tx = gx - x0
      const ty = gy - y0
      const i = y0 * gridW + x0
      const v00 = fieldGrid[i]
      const v10 = fieldGrid[i + 1]
      const v01 = fieldGrid[i + gridW]
      const v11 = fieldGrid[i + gridW + 1]
      const a = v00 + (v10 - v00) * tx
      const b = v01 + (v11 - v01) * tx
      return a + (b - a) * ty
    }

    const draw = (time: number, dt: number) => {
      if (!image || !pixels) return
      pixels.fill(0)

      const width = canvas.width
      const height = canvas.height
      const cols = Math.ceil(width / dot)
      const rows = Math.ceil(height / dot)
      const animate = !motion.matches
      const t = animate ? time * 0.001 : 0
      const radius = cssWidth < 640 ? 118 : 156
      const radius2 = radius * radius

      if (animate) {
        pointerX = easeToward(pointerX, pointerTargetX, POINTER_EASE, dt)
        pointerY = easeToward(pointerY, pointerTargetY, POINTER_EASE, dt)
        pointerGlow = easeToward(pointerGlow, pointerOn ? 1 : 0, GLOW_EASE, dt)
      } else {
        pointerX = pointerTargetX
        pointerY = pointerTargetY
        pointerGlow = pointerOn ? 1 : 0
      }

      buildField(t)

      for (let row = 0; row < rows; row += 1) {
        const y = row * dot
        const cssY = (y + dot * 0.5) / dpr

        for (let col = 0; col < cols; col += 1) {
          const x = col * dot
          const cssX = (x + dot * 0.5) / dpr
          let field = sampleField(cssX, cssY)

          if (pointerGlow > 0.01) {
            const dx = cssX - pointerX
            const dy = cssY - pointerY
            const dist2 = dx * dx + dy * dy
            if (dist2 < radius2 * 2.4) {
              const dist = Math.sqrt(dist2)
              const halo = Math.exp(-dist2 / (radius2 * 0.72))
              const ripple = animate
                ? 0.62 + 0.38 * Math.sin(dist * 0.078 - t * 3.4)
                : 1
              field = Math.min(1, field + pointerGlow * halo * ripple * 0.46)
            }
          }

          field = Math.max(0, field - 0.03) / 0.97
          if (field <= 0.02) continue

          const threshold = BAYER_8[row % 8][col % 8]
          if (field < threshold) continue

          const color = COLOR_LUT[Math.min(255, Math.round(field * 255))]
          const alpha = Math.round(48 + field * 150)
          stamp(x, y, dot, color.r, color.g, color.b, alpha)
        }
      }

      ctx.putImageData(image, 0, 0)
    }

    const loop = (now: number) => {
      if (!running) return
      if (visible && now - lastFrame >= FRAME_MS - 2) {
        const dt = lastTick ? Math.min((now - lastTick) / 1000, 0.12) : 1 / FPS
        lastFrame = now
        lastTick = now
        draw(now, dt)
      }
      if (!motion.matches) raf = window.requestAnimationFrame(loop)
    }

    const syncPointer = () => {
      const rect = host.getBoundingClientRect()
      pointerTargetX = pointerClientX - rect.left
      pointerTargetY = pointerClientY - rect.top
      pointerOn =
        pointerClientX >= rect.left &&
        pointerClientX <= rect.right &&
        pointerClientY >= rect.top &&
        pointerClientY <= rect.bottom
    }

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch' && event.buttons === 0) return
      pointerClientX = event.clientX
      pointerClientY = event.clientY
      if (!pointerOn && pointerGlow < 0.02) {
        const rect = host.getBoundingClientRect()
        pointerX = event.clientX - rect.left
        pointerY = event.clientY - rect.top
      }
      syncPointer()
      if (motion.matches) draw(performance.now(), 0)
    }

    const onPointerLeave = () => {
      pointerOn = false
      if (motion.matches) draw(performance.now(), 0)
    }

    const onTouchEnd = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        pointerOn = false
        if (motion.matches) draw(performance.now(), 0)
      }
    }

    const onResize = () => {
      resize()
      draw(performance.now(), 0)
    }

    const onMotion = () => {
      window.cancelAnimationFrame(raf)
      draw(performance.now(), 0)
      if (!motion.matches && running) raf = window.requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      visible = !document.hidden
    }

    const observer = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries.at(-1)?.isIntersecting) && !document.hidden
      },
      { rootMargin: '80px' },
    )
    observer.observe(host)

    resize()
    draw(performance.now(), 0)
    if (!motion.matches) raf = window.requestAnimationFrame(loop)

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('pointerdown', onPointer, { passive: true })
    window.addEventListener('pointerup', onTouchEnd, { passive: true })
    window.addEventListener('pointercancel', onTouchEnd, { passive: true })
    window.addEventListener('scroll', syncPointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibility)
    motion.addEventListener('change', onMotion)

    return () => {
      running = false
      window.cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('pointerup', onTouchEnd)
      window.removeEventListener('pointercancel', onTouchEnd)
      window.removeEventListener('scroll', syncPointer)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      motion.removeEventListener('change', onMotion)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-dither" aria-hidden />
}
