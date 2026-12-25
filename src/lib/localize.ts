import type { Locale } from '../types'

export function localize(
  locale: Locale,
  en: string,
  zhTw: string,
  zhCn: string,
): string {
  if (locale === 'zh-TW') return zhTw
  if (locale === 'zh-CN') return zhCn
  return en
}

export function localeTag(locale: Locale): string {
  if (locale === 'zh-TW') return 'zh-Hant'
  if (locale === 'zh-CN') return 'zh-Hans'
  return 'en'
}

export function intlLocale(locale: Locale): string {
  if (locale === 'zh-TW') return 'zh-TW'
  if (locale === 'zh-CN') return 'zh-CN'
  return 'en-US'
}
