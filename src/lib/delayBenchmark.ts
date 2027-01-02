import type { TrackRecordRow } from '../types'

export const ET_TIME_ZONE = 'America/New_York'
export const SHARE_CARD_WIDTH = 1200
export const SHARE_CARD_HEIGHT = 675
export const SHARE_CARD_WATERMARK = '1chooo.github.io/grok-4.8'

export interface DelayBar {
  id: string
  model: string
  windowStart: string
  windowEnd: string
  releasedOn: string | null
  ongoing: boolean
  countFromDeadline: boolean
  delayMin: number
  delayMax: number
  heightValue: number
  valueLabel: string
}

export function etToday(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: ET_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

export function daysBetween(start: string, end: string): number {
  const from = Date.parse(`${start}T12:00:00Z`)
  const to = Date.parse(`${end}T12:00:00Z`)
  return Math.max(0, Math.round((to - from) / 86_400_000))
}

export function formatDelayValue(
  bar: Pick<DelayBar, 'ongoing' | 'countFromDeadline' | 'delayMin' | 'delayMax'>,
): string {
  if (bar.ongoing) return `≥${bar.delayMin}`
  if (bar.countFromDeadline || bar.delayMin === bar.delayMax) return String(bar.delayMin)
  return `${bar.delayMin}–${bar.delayMax}`
}

export function axisMaxFor(bars: DelayBar[]): number {
  const peak = Math.max(10, ...bars.map((bar) => bar.heightValue))
  return Math.ceil((peak + 6) / 10) * 10
}

export function axisTicks(max: number): number[] {
  const step = max <= 20 ? 5 : 10
  const ticks: number[] = []
  for (let value = 0; value <= max; value += step) ticks.push(value)
  return ticks
}

export function buildDelayBars(rows: TrackRecordRow[], today: string): DelayBar[] {
  const bars = rows
    .filter((row) => row.benchmark)
    .map((row) => {
      const ongoing = row.released_on == null
      const countFromDeadline = Boolean(row.count_from_deadline)
      const endDate = row.released_on ?? today
      const delayMin = daysBetween(row.window_end, endDate)
      const delayMax = daysBetween(row.window_start, endDate)
      const heightValue = ongoing || countFromDeadline ? delayMin : delayMax
      const bar: DelayBar = {
        id: row.id,
        model: row.model,
        windowStart: row.window_start,
        windowEnd: row.window_end,
        releasedOn: row.released_on,
        ongoing,
        countFromDeadline,
        delayMin,
        delayMax,
        heightValue,
        valueLabel: '',
      }
      bar.valueLabel = formatDelayValue(bar)
      return bar
    })

  return bars.sort((a, b) => b.heightValue - a.heightValue || a.model.localeCompare(b.model))
}
