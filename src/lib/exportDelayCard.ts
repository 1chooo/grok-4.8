import {
  SHARE_CARD_HEIGHT,
  SHARE_CARD_WATERMARK,
  SHARE_CARD_WIDTH,
  axisMaxFor,
  axisTicks,
  type DelayBar,
} from './delayBenchmark'

export interface DelayCardCopy {
  title: string
  subtitle: string
  footnote: string
  stillCounting: string
  captions: Array<{
    model: string
    promised: string
    outcome: string
  }>
}

const FONT_SANS = '"Geist Variable", "Noto Sans TC", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif'
const FONT_MONO = '"Geist Mono Variable", "Geist Variable", ui-monospace, monospace'

async function ensureFonts(): Promise<void> {
  if (!document.fonts) return
  await Promise.all([
    document.fonts.load('600 42px "Geist Variable"'),
    document.fonts.load('500 22px "Geist Variable"'),
    document.fonts.load('500 18px "Geist Mono Variable"'),
    document.fonts.load('600 28px "Geist Variable"'),
    document.fonts.ready,
  ])
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/)
  if (words.length === 1) {
    const chars = [...text]
    const lines: string[] = []
    let current = ''
    for (const char of chars) {
      const next = current + char
      if (ctx.measureText(next).width <= maxWidth || current === '') {
        current = next
      } else {
        lines.push(current)
        current = char
      }
    }
    if (current) lines.push(current)
    return lines
  }

  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (ctx.measureText(next).width <= maxWidth || current === '') {
      current = next
    } else {
      lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines
}

function drawStripedCap(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
): void {
  ctx.save()
  ctx.beginPath()
  ctx.rect(x, y, width, height)
  ctx.clip()
  ctx.fillStyle = '#f4f4f5'
  ctx.fillRect(x, y, width, height)
  ctx.strokeStyle = '#09090b'
  ctx.lineWidth = 3
  for (let offset = -height; offset < width + height; offset += 10) {
    ctx.beginPath()
    ctx.moveTo(x + offset, y + height)
    ctx.lineTo(x + offset + height, y)
    ctx.stroke()
  }
  ctx.restore()
  ctx.strokeStyle = 'rgba(255,255,255,0.88)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(x + 0.75, y + 0.75, width - 1.5, height - 1.5)
}

export async function renderDelayShareCard(
  bars: DelayBar[],
  copy: DelayCardCopy,
): Promise<Blob> {
  await ensureFonts()

  const canvas = document.createElement('canvas')
  canvas.width = SHARE_CARD_WIDTH
  canvas.height = SHARE_CARD_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is unavailable')

  ctx.fillStyle = '#09090b'
  ctx.fillRect(0, 0, SHARE_CARD_WIDTH, SHARE_CARD_HEIGHT)

  const glow = ctx.createRadialGradient(600, -40, 20, 600, 40, 520)
  glow.addColorStop(0, 'rgba(255,255,255,0.06)')
  glow.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, SHARE_CARD_WIDTH, SHARE_CARD_HEIGHT)

  ctx.fillStyle = '#fafafa'
  ctx.font = `650 40px ${FONT_SANS}`
  ctx.fillText(copy.title, 56, 72)

  ctx.fillStyle = '#a1a1aa'
  ctx.font = `500 20px ${FONT_SANS}`
  const subtitleLines = wrapText(ctx, copy.subtitle, 1088)
  subtitleLines.forEach((line, index) => {
    ctx.fillText(line, 56, 108 + index * 26)
  })

  const chartTop = 168
  const chartBottom = 500
  const chartLeft = 92
  const chartRight = 1144
  const chartHeight = chartBottom - chartTop
  const max = axisMaxFor(bars)
  const ticks = axisTicks(max)

  ctx.font = `500 14px ${FONT_MONO}`
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  for (const tick of ticks) {
    const y = chartBottom - (tick / max) * chartHeight
    ctx.strokeStyle = tick === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.1)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(chartLeft, y)
    ctx.lineTo(chartRight, y)
    ctx.stroke()
    ctx.fillStyle = '#a1a1aa'
    ctx.fillText(String(tick), chartLeft - 14, y)
  }

  const slot = (chartRight - chartLeft) / Math.max(bars.length, 1)
  const barWidth = Math.min(92, slot * 0.42)
  const capHeight = 28

  bars.forEach((bar, index) => {
    const cx = chartLeft + slot * index + slot / 2
    const x = cx - barWidth / 2
    const solidHeight = Math.max(6, (bar.heightValue / max) * chartHeight)
    const cap = bar.ongoing ? capHeight : 0
    const solidTop = chartBottom - solidHeight
    const capTop = solidTop - cap

    if (bar.ongoing) {
      ctx.fillStyle = '#fafafa'
      ctx.fillRect(x, solidTop, barWidth, solidHeight)
      drawStripedCap(ctx, x, capTop, barWidth, capHeight)
    } else {
      const mute = bar.countFromDeadline ? '#fafafa' : index === 1 ? '#71717a' : '#52525b'
      ctx.fillStyle = mute
      ctx.fillRect(x, solidTop, barWidth, solidHeight)
    }

    ctx.textAlign = 'center'
    ctx.textBaseline = 'bottom'
    ctx.fillStyle = '#fafafa'
    ctx.font = `650 22px ${FONT_SANS}`
    ctx.fillText(bar.valueLabel, cx, (bar.ongoing ? capTop : solidTop) - 10)

    const caption = copy.captions[index]
    ctx.textBaseline = 'top'
    ctx.fillStyle = '#fafafa'
    ctx.font = `650 20px ${FONT_SANS}`
    ctx.fillText(caption?.model ?? bar.model, cx, chartBottom + 16)
    ctx.fillStyle = '#a1a1aa'
    ctx.font = `500 15px ${FONT_SANS}`
    ctx.fillText(caption?.promised ?? '', cx, chartBottom + 42)
    ctx.fillText(caption?.outcome ?? '', cx, chartBottom + 62)
    if (bar.ongoing) {
      ctx.fillStyle = '#d4d4d8'
      ctx.fillText(copy.stillCounting, cx, chartBottom + 82)
    }
  })

  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#71717a'
  ctx.font = `500 14px ${FONT_SANS}`
  const footnoteLines = wrapText(ctx, copy.footnote, 820)
  footnoteLines.forEach((line, index) => {
    ctx.fillText(line, 56, 628 + index * 18)
  })

  ctx.textAlign = 'right'
  ctx.fillStyle = '#52525b'
  ctx.font = `500 14px ${FONT_MONO}`
  ctx.fillText(SHARE_CARD_WATERMARK, 1144, 646)

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/png')
  })
  if (!blob) throw new Error('PNG export failed')
  return blob
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
