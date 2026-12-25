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
    <section className="dash-block" id="spec-drift">
      <div className="dash-shell">
        <h2 className="dash-title">{t('specDrift', locale)}</h2>

        <ol className="drift-strip">
          {items.map((item, index) => {
            const latest = index === items.length - 1
            return (
              <li key={item.id} className="drift-step">
                <p className="font-mono text-[0.68rem] text-[var(--color-mute)]">
                  {formatShortDate(item.date, locale)}
                </p>
                <p
                  className={`mt-1 text-[0.86rem] leading-snug font-semibold tracking-tight ${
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
