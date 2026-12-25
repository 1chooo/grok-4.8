import { t } from '../i18n'
import { formatShortDate } from '../lib/format'
import { localize } from '../lib/localize'
import type { Locale, SpecDrift as SpecDriftItem } from '../types'

interface SpecDriftProps {
  items: SpecDriftItem[]
  locale: Locale
}

export function SpecDrift({ items, locale }: SpecDriftProps) {
  return (
    <section className="border-b border-[var(--color-line)] py-8 sm:py-12">
      <div className="page-shell">
        <h2 className="mb-4 text-xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-2xl">
          {t('specDrift', locale)}
        </h2>

        <ol className="grid grid-cols-2 gap-2">
          {items.map((item, index) => {
            const latest = index === items.length - 1
            const spanFull = latest && items.length % 2 === 1
            return (
              <li
                key={item.id}
                className={`rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-3${
                  spanFull ? ' col-span-2' : ''
                }`}
              >
                <p className="font-mono text-xs text-[var(--color-mute)]">
                  {formatShortDate(item.date, locale)}
                </p>
                <p
                  className={`mt-1 text-[0.98rem] leading-snug font-semibold tracking-tight ${
                    latest ? 'text-amber-300' : 'text-[var(--color-ink)]'
                  }`}
                >
                  {localize(locale, item.label_en, item.label_zh, item.label_zh_cn)}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
