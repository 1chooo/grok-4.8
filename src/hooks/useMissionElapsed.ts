import { useEffect, useState } from 'react'

export interface MissionElapsed {
  days: number
  hours: number
  minutes: number
  seconds: number
  totalMs: number
}

function compute(namedAt: string, frozenAt?: string | null): MissionElapsed {
  const start = new Date(namedAt).getTime()
  const end = frozenAt ? new Date(frozenAt).getTime() : Date.now()
  const totalMs = Math.max(0, end - start)
  const totalSeconds = Math.floor(totalMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds, totalMs }
}

export function useMissionElapsed(
  namedAt: string,
  frozenAt?: string | null,
): MissionElapsed {
  const [elapsed, setElapsed] = useState(() => compute(namedAt, frozenAt))

  useEffect(() => {
    setElapsed(compute(namedAt, frozenAt))
    if (frozenAt) return
    const id = window.setInterval(() => {
      setElapsed(compute(namedAt, frozenAt))
    }, 1000)
    return () => window.clearInterval(id)
  }, [namedAt, frozenAt])

  return elapsed
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0')
}
