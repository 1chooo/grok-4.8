import { t } from '../i18n'
import { localize } from '../lib/localize'
import type { Locale, TrackRecordData, TrackRecordStatus } from '../types'
import { DelayBenchmark } from './DelayBenchmark'

interface TrackRecordProps {
  data: TrackRecordData
  locale: Locale
}

export function TrackRecord({ data, locale }: TrackRecordProps) {
  return (
    <section className="dash-block" id="track-record">
      <div className="dash-shell">
        <h2 className="dash-title">{t('trackRecord', locale)}</h2>

        <DelayBenchmark data={data} locale={locale} />

        <div className="track-table" role="table" aria-label={t('trackRecord', locale)}>
          <div className="track-head" role="row">
            <span role="columnheader">{t('trackModel', locale)}</span>
            <span role="columnheader">{t('trackPreview', locale)}</span>
            <span role="columnheader">{t('trackExpected', locale)}</span>
            <span role="columnheader">{t('trackActual', locale)}</span>
          </div>

          {data.rows.map((row) => (
            <article
              key={row.id}
              className="track-row"
              role="row"
              data-status={row.status}
            >
              <div className="track-model" role="cell">
                <span>{row.model}</span>
                {row.delta ? <span className="track-delta">{row.delta}</span> : null}
              </div>
              <TrackCell
                label={t('trackPreview', locale)}
                value={localize(locale, row.preview_en, row.preview_zh, row.preview_zh_cn)}
                href={row.preview_url}
              />
              <TrackCell
                label={t('trackExpected', locale)}
                value={localize(locale, row.expected_en, row.expected_zh, row.expected_zh_cn)}
              />
              <TrackCell
                label={t('trackActual', locale)}
                value={localize(locale, row.actual_en, row.actual_zh, row.actual_zh_cn)}
                href={row.actual_url}
                status={row.status}
              />
            </article>
          ))}
        </div>

        <p className="track-note">
          {t('trackNote', locale)}{' '}
          <a href={data.release_notes_url} target="_blank" rel="noreferrer">
            {t('trackNoteRelease', locale)}
          </a>
          {t('trackNoteJoin', locale)}{' '}
          <a href={data.promise_source_url} target="_blank" rel="noreferrer">
            @{data.promise_source_handle}
          </a>
        </p>
      </div>
    </section>
  )
}

function TrackCell({
  label,
  value,
  href,
  status,
}: {
  label: string
  value: string
  href?: string
  status?: TrackRecordStatus
}) {
  return (
    <div className="track-cell" role="cell" data-status={status}>
      <span className="track-label">{label}</span>
      <span className="track-value">
        {href ? (
          <a href={href} target="_blank" rel="noreferrer">
            {value}
          </a>
        ) : (
          value
        )}
      </span>
    </div>
  )
}
