import type { Locale } from '../types'

export function formatEt(iso: string, locale: Locale): string {
  const date = new Date(iso)
  const formatter = new Intl.DateTimeFormat(locale === 'zh' ? 'zh-TW' : 'en-US', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  })
  return formatter.format(date)
}

export function formatShortDate(isoDate: string, locale: Locale): string {
  const date = new Date(`${isoDate}T12:00:00-05:00`)
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-TW' : 'en-US', {
    timeZone: 'America/New_York',
    month: 'short',
    day: 'numeric',
  }).format(date)
}
