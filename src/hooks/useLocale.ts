import { useCallback, useEffect, useState } from 'react'
import { localeTag } from '../lib/localize'
import type { Locale } from '../types'

const STORAGE_KEY = 'grok48-locale'
const LOCALES: Locale[] = ['en', 'zh-TW', 'zh-CN']

function readLocale(): Locale {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === 'en' || raw === 'zh-TW' || raw === 'zh-CN') return raw
    // Migrate previous zh default
    if (raw === 'zh') return 'zh-TW'
  } catch {
    /* ignore */
  }
  return 'en'
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>(readLocale)

  useEffect(() => {
    document.documentElement.lang = localeTag(locale)
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  return { locale, setLocale, locales: LOCALES }
}
