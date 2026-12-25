import { t } from '../i18n'
import { formatEt } from '../lib/format'
import { localize } from '../lib/localize'
import type { Anomaly, Locale, PromiseEvent } from '../types'
import { Stamp } from './Stamp'

interface AnomaliesProps {
  anomalies: Anomaly[]
  events: PromiseEvent[]
  locale: Locale
}

export function Anomalies({ anomalies, events, locale }: AnomaliesProps) {
  const byId = new Map(events.map((e) => [e.id, e]))

  return (
    <section className="border-b border-[var(--color-line)] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 font-display text-2xl font-semibold text-white sm:text-3xl">
          {t('anomalies', locale)}
        </h2>

        <div className="space-y-8">
          {anomalies.map((anomaly) => {
            const linked = anomaly.events
              .map((id) => byId.get(id))
              .filter(Boolean) as PromiseEvent[]

            return (
              <div key={anomaly.id} className="panel p-5 sm:p-6">
                <h3 className="mb-5 font-display text-xl font-semibold text-white sm:text-2xl">
                  {localize(locale, anomaly.title_en, anomaly.title_zh, anomaly.title_zh_cn)}
                </h3>

                <div className="grid gap-3 md:grid-cols-2">
                  {linked.map((event, index) => (
                    <article
                      key={event.id}
                      className="border border-[var(--color-line)] bg-black p-4"
                    >
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[0.65rem] text-[var(--color-mute)]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <Stamp stamp={event.stamp} locale={locale} />
                        <span className="font-mono text-[0.65rem] text-[var(--color-mute)]">
                          {formatEt(event.posted_at, locale)}
                        </span>
                      </div>
                      <blockquote className="text-sm leading-relaxed text-white sm:text-[0.95rem]">
                        “{event.quote}”
                      </blockquote>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--color-mute)]">
                        {localize(locale, event.note_en, event.note_zh, event.note_zh_cn)}
                      </p>
                      <a
                        href={event.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex font-mono text-[0.68rem] tracking-[0.06em] text-[var(--color-link)] uppercase hover:text-white"
                      >
                        {t('viewReceipt', locale)}
                      </a>
                    </article>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
