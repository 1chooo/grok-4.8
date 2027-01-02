import { useMemo, useState, type CSSProperties } from 'react'
import { useEtToday } from '../hooks/useEtToday'
import {
  delayFootnote,
  delayOutcomeLabel,
  delayPromisedLabel,
  t,
} from '../i18n'
import {
  axisMaxFor,
  axisTicks,
  buildDelayBars,
  type DelayBar,
} from '../lib/delayBenchmark'
import { downloadBlob, renderDelayShareCard } from '../lib/exportDelayCard'
import { formatShortDate } from '../lib/format'
import type { Locale, TrackRecordData } from '../types'

interface DelayBenchmarkProps {
  data: TrackRecordData
  locale: Locale
}

export function DelayBenchmark({ data, locale }: DelayBenchmarkProps) {
  const today = useEtToday()
  const bars = useMemo(() => buildDelayBars(data.rows, today), [data.rows, today])
  const max = axisMaxFor(bars)
  const ticks = axisTicks(max)
  const asOf = formatShortDate(today, locale)
  const stillCounting = bars.some((bar) => bar.ongoing)
  const footnote = delayFootnote(locale, asOf, stillCounting)
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState(false)

  const captions = bars.map((bar) => captionFor(bar, locale))

  async function onExport() {
    setExporting(true)
    setExportError(false)
    try {
      const blob = await renderDelayShareCard(bars, {
        title: t('delayBenchmark', locale),
        subtitle: t('delayBenchmarkSub', locale),
        footnote,
        stillCounting: t('delayStillCounting', locale),
        captions,
      })
      downloadBlob(blob, 'grok-delay-benchmark.png')
    } catch {
      setExportError(true)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="delay-card" id="delay-benchmark">
      <div className="delay-card-head">
        <div className="delay-card-copy">
          <h3 className="delay-title">{t('delayBenchmark', locale)}</h3>
          <p className="delay-sub">{t('delayBenchmarkSub', locale)}</p>
        </div>
        <button
          type="button"
          className="sx-btn sx-btn-ghost delay-export"
          onClick={() => void onExport()}
          disabled={exporting}
          aria-label={`${t('delayExport', locale)} — ${t('delayExportHint', locale)}`}
        >
          {exporting ? t('delayExporting', locale) : t('delayExport', locale)}
        </button>
      </div>

      <div
        className="delay-chart"
        role="img"
        aria-label={bars
          .map((bar) => `${bar.model} ${bar.valueLabel}`)
          .join(', ')}
      >
        <div className="delay-plot">
          <div className="delay-y" aria-hidden>
            {ticks
              .slice()
              .reverse()
              .map((tick) => (
                <span key={tick} style={{ bottom: `${(tick / max) * 100}%` }}>
                  {tick}
                </span>
              ))}
          </div>
          <div className="delay-stage">
            {ticks.map((tick) => (
              <span
                key={tick}
                className="delay-grid"
                style={{ bottom: `${(tick / max) * 100}%` }}
              />
            ))}
            <div className="delay-bars">
              {bars.map((bar, index) => {
                const heightPct = (bar.heightValue / max) * 100
                return (
                  <div
                    key={bar.id}
                    className="delay-col"
                    data-ongoing={bar.ongoing}
                    data-final={bar.countFromDeadline && !bar.ongoing}
                    data-rank={index}
                  >
                    <div className="delay-col-track">
                      <div
                        className="delay-bar-stack"
                        style={{ '--delay-h': `${heightPct}%` } as CSSProperties}
                      >
                        <span className="delay-value">{bar.valueLabel}</span>
                        {bar.ongoing ? (
                          <span
                            className="delay-cap"
                            title={t('delayStillCounting', locale)}
                          />
                        ) : null}
                        <span className="delay-bar" />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="delay-labels">
          <span className="delay-label-spacer" aria-hidden />
          {bars.map((bar, index) => (
            <div key={bar.id} className="delay-label">
              <strong>{bar.model}</strong>
              <span>{captions[index]?.promised}</span>
              <span>{captions[index]?.outcome}</span>
              {bar.ongoing ? (
                <span className="delay-counting">{t('delayStillCounting', locale)}</span>
              ) : bar.countFromDeadline ? (
                <span className="delay-counting">{t('delayFinal', locale)}</span>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <p className="delay-foot">{footnote}</p>
      {exportError ? (
        <p className="delay-export-error" role="alert">
          {t('delayExportError', locale)}
        </p>
      ) : null}
    </div>
  )
}

function captionFor(bar: DelayBar, locale: Locale) {
  const byDeadline =
    bar.windowStart !== bar.windowEnd && (bar.ongoing || bar.countFromDeadline)
  return {
    model: bar.model,
    promised: delayPromisedLabel(locale, bar.windowStart, bar.windowEnd, byDeadline),
    outcome: delayOutcomeLabel(locale, bar.releasedOn, bar.countFromDeadline),
  }
}
