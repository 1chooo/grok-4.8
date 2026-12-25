import { useEffect, useRef } from 'react'

interface SnowfallProps {
  enabled: boolean
}

interface Flake {
  x: number
  y: number
  r: number
  speed: number
  drift: number
  alpha: number
}

export function Snowfall({ enabled }: SnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!enabled) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let flakes: Flake[] = []
    let raf = 0
    let running = true

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(95, Math.floor((window.innerWidth * window.innerHeight) / 18000))
      flakes = Array.from({ length: count }, () => spawn(true))
    }

    const spawn = (anywhere: boolean): Flake => ({
      x: Math.random() * window.innerWidth,
      y: anywhere ? Math.random() * window.innerHeight : -8,
      r: 0.7 + Math.random() * 1.6,
      speed: 0.3 + Math.random() * 0.65,
      drift: (Math.random() - 0.5) * 0.4,
      alpha: 0.22 + Math.random() * 0.48,
    })

    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (const flake of flakes) {
        flake.y += flake.speed
        flake.x += flake.drift
        if (flake.y > window.innerHeight + 6) {
          Object.assign(flake, spawn(false), { y: -6 })
        }
        if (flake.x < -6) flake.x = window.innerWidth + 6
        if (flake.x > window.innerWidth + 6) flake.x = -6
        ctx.beginPath()
        ctx.fillStyle = `rgba(220, 225, 230, ${flake.alpha})`
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = window.requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      running = false
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      className="snowfall-canvas"
      aria-hidden
    />
  )
}
