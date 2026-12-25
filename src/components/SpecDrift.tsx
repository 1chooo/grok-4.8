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
    <section className="border-b border-[var(--color-line)] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-2xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">
          {t('specDrift', locale)}
        </h2>

        <div className="panel p-5 sm:p-7">
          <div className="relative hidden h-px md:block">
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--color-line)]" />
          </div>

          <ol className="grid gap-4 md:-mt-1.5 md:grid-cols-4">
            {items.map((item, index) => {
              const latest = index === items.length - 1
              return (
                <li key={item.id} className="relative">
                  <div className="mb-3 hidden items-center gap-2 md:flex">
                    <span className="drift-node" data-latest={latest} />
                    <span className="font-mono text-xs text-[var(--color-mute)]">
                      {formatShortDate(item.date, locale)}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[var(--color-elevated)] p-4">
                    <p className="font-mono text-xs text-[var(--color-mute)] md:hidden">
                      {formatShortDate(item.date, locale)}
                    </p>
                    <p
                      className={`mt-1 text-base leading-snug font-semibold tracking-tight ${
                        latest ? 'text-amber-300' : 'text-[var(--color-ink)]'
                      }`}
                    >
                      {localize(locale, item.label_en, item.label_zh, item.label_zh_cn)}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
