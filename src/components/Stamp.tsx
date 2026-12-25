import clsx from 'clsx'
import { copy } from '../i18n'
import type { EventStamp, Locale } from '../types'

export function Stamp({ stamp, locale }: { stamp: EventStamp; locale: Locale }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center border px-2 py-0.5 font-mono text-[0.65rem] tracking-[0.08em] uppercase',
        `stamp-${stamp}`,
      )}
    >
      {copy.stampLabels[stamp][locale]}
    </span>
  )
}
