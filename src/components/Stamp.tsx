import clsx from 'clsx'
import { copy } from '../i18n'
import type { EventStamp, Locale } from '../types'

export function Stamp({ stamp, locale }: { stamp: EventStamp; locale: Locale }) {
  return (
    <span className={clsx('stamp', `stamp-${stamp}`)}>
      {copy.stampLabels[stamp][locale]}
    </span>
  )
}
