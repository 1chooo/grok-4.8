import { copy } from '../i18n'
import { formatShortDate } from '../lib/format'
import type { Locale, SpecDrift as SpecDriftItem } from '../types'

interface SpecDriftProps {
  items: SpecDriftItem[]
  locale: Locale
}

export function SpecDrift({ items, locale }: SpecDriftProps) {
  return (
    <section className="border-b border-[var(--color-line)] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            {copy.specDrift[locale]}
          </h2>
          <p className="mt-2 text-sm text-[var(--color-mute)] sm:text-base">
            {copy.specDriftSub[locale]}
          </p>
        </header>

        <div className="panel overflow-hidden p-5 sm:p-7">
          <div className="drift-track relative hidden h-px md:block">
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--color-line)]" />
          </div>

          <ol className="mt-0 grid gap-6 md:-mt-2 md:grid-cols-4">
            {items.map((item, index) => {
              const latest = index === items.length - 1
              return (
                <li key={item.id} className="relative">
                  <div className="mb-3 hidden items-center gap-2 md:flex">
                    <span className="drift-node" data-latest={latest} />
                    <span className="font-mono text-[0.65rem] text-[var(--color-mute)]">
                      {formatShortDate(item.date, locale)}
                    </span>
                  </div>
                  <div className="border border-[var(--color-line)] bg-black/40 p-4">
                    <p className="font-mono text-[0.65rem] text-[var(--color-mute)] md:hidden">
                      {formatShortDate(item.date, locale)}
                    </p>
                    <p
                      className={`mt-1 font-display text-lg leading-tight font-semibold ${
                        latest ? 'text-[var(--color-amber)]' : 'text-white'
                      }`}
                    >
                      {locale === 'zh' ? item.label_zh : item.label_en}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-mute)]">
                      {locale === 'zh' ? item.detail_zh : item.detail_en}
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
