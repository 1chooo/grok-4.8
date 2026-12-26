import { useEffect, useState } from 'react'
import { etToday } from '../lib/delayBenchmark'

export function useEtToday(): string {
  const [today, setToday] = useState(() => etToday())

  useEffect(() => {
    const sync = () => setToday(etToday())
    sync()
    const id = window.setInterval(sync, 60_000)
    const onVisible = () => {
      if (document.visibilityState === 'visible') sync()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  return today
}
