import { useCallback, useState } from 'react'
import { holdToasts } from '../i18n'
import type { Locale } from '../types'

const STORAGE_KEY = 'grok48-hold-count'

function readCount(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return 0
    const n = Number.parseInt(raw, 10)
    return Number.isFinite(n) && n >= 0 ? n : 0
  } catch {
    return 0
  }
}

export function useHoldCounter(locale: Locale) {
  const [count, setCount] = useState(readCount)
  const [toast, setToast] = useState<string | null>(null)

  const hold = useCallback(() => {
    setCount((prev) => {
      const next = prev + 1
      try {
        localStorage.setItem(STORAGE_KEY, String(next))
      } catch {
        /* ignore quota */
      }
      return next
    })
    const list = holdToasts[locale]
    const message = list[Math.floor(Math.random() * list.length)]
    setToast(message)
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current))
    }, 2800)
  }, [locale])

  return { count, hold, toast }
}
