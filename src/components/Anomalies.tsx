import { useState } from 'react'
import { t } from '../i18n'
import { formatCompactEt } from '../lib/format'
import { localize } from '../lib/localize'
import type { Anomaly, Locale, PromiseEvent } from '../types'
import { Stamp } from './Stamp'

interface AnomaliesProps {
  anomalies: Anomaly[]
  events: PromiseEvent[]
  locale: Locale
}

export function Anomalies({ anomalies, events, locale }: AnomaliesProps) {
  const [openId, setOpenId] = useState<string | null>(null)
  const byId = new Map(events.map((e) => [e.id, e]))

  return (
    <section className="dash-block" id="anomalies">
      <div className="dash-shell">
        <h2 className="dash-title">{t('anomalies', locale)}</h2>

        <div className="anomaly-grid">
          {anomalies.map((anomaly) => {
            const linked = anomaly.events
              .map((id) => byId.get(id))
              .filter(Boolean) as PromiseEvent[]
            const open = openId === anomaly.id

            return (
              <div key={anomaly.id} className="anomaly-card" data-open={open}>
                <button
                  type="button"
                  className="anomaly-toggle"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : anomaly.id)}
                >
                  <span className="min-w-0">
                    <span className="block text-[0.92rem] leading-snug font-semibold tracking-tight text-[var(--color-ink)]">
                      {localize(locale, anomaly.title_en, anomaly.title_zh, anomaly.title_zh_cn)}
                    </span>
                  </span>
                  <span className="chevron" aria-hidden />
                </button>

                {open ? (
                  <div className="space-y-2 border-t border-[var(--color-line)] px-3 pb-3 pt-2.5">
                    {linked.map((event, index) => (
                      <article
                        key={event.id}
                        className="rounded-xl bg-[var(--color-elevated)] p-3"
                      >
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[0.68rem] text-[var(--color-mute)]">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <Stamp stamp={event.stamp} locale={locale} />
                          <span className="font-mono text-[0.68rem] text-[var(--color-mute)]">
                            {formatCompactEt(event.posted_at, locale)}
                          </span>
                        </div>
                        <blockquote className="quote text-sm text-[var(--color-ink)]">
                          “{event.quote}”
                        </blockquote>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--color-mute)]">
                          {localize(locale, event.note_en, event.note_zh, event.note_zh_cn)}
                        </p>
                        <a
                          href={event.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-flex min-h-10 items-center font-mono text-xs text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                        >
                          {t('viewReceipt', locale)}
                        </a>
                      </article>
                    ))}
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
