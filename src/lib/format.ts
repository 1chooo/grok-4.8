import { intlLocale } from './localize'
import type { Locale } from '../types'

export function formatEt(iso: string, locale: Locale): string {
  const date = new Date(iso)
  return new Intl.DateTimeFormat(intlLocale(locale), {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  }).format(date)
}

export function formatCompactEt(iso: string, locale: Locale): string {
  const date = new Date(iso)
  return new Intl.DateTimeFormat(intlLocale(locale), {
    timeZone: 'America/New_York',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}

export function formatMonthEt(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    timeZone: 'America/New_York',
    month: 'short',
  }).format(new Date(iso))
}

export function formatShortDate(isoDate: string, locale: Locale): string {
  const date = new Date(`${isoDate}T12:00:00-05:00`)
  return new Intl.DateTimeFormat(intlLocale(locale), {
    timeZone: 'America/New_York',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export function formatPromiseDay(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    timeZone: 'America/New_York',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso))
}

export function formatPostDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso))
}
