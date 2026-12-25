import { useMemo, useState } from 'react'
import { copy, t } from '../i18n'
import { formatEt } from '../lib/format'
import { localize } from '../lib/localize'
import type {
  EventStamp,
  Locale,
  Person,
  PersonFilter,
  PromiseEvent,
  StampFilter,
} from '../types'
import { Stamp } from './Stamp'

interface TimelineProps {
  events: PromiseEvent[]
  people: Person[]
  locale: Locale
}

const PERSON_FILTERS: PersonFilter[] = [
  'all',
  'elon',
  'sui',
  'poteto',
  'grok',
  'perks',
]
const STAMP_FILTERS: StampFilter[] = [
  'all',
  'scrubbed',
  'new_promise',
  'flipflop',
  'perk',
]

export function Timeline({ events, people, locale }: TimelineProps) {
  const [personFilter, setPersonFilter] = useState<PersonFilter>('all')
  const [stampFilter, setStampFilter] = useState<StampFilter>('all')
  const peopleById = useMemo(
    () => new Map(people.map((p) => [p.id, p])),
    [people],
  )

  const filtered = useMemo(() => {
    const sorted = [...events].sort(
      (a, b) => new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime(),
    )
    return sorted.filter((event) => {
      const personOk =
        personFilter === 'all'
          ? true
          : personFilter === 'perks'
            ? event.stamp === 'perk' || event.type === 'perk'
            : event.person === personFilter
      const stampOk = stampFilter === 'all' ? true : event.stamp === stampFilter
      return personOk && stampOk
    })
  }, [events, personFilter, stampFilter])

  return (
    <section className="border-b border-[var(--color-line)] py-10 sm:py-12" id="mission-log">
      <div className="page-shell">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-2xl">
          {t('missionLog', locale)}
        </h2>

        <div className="mb-5 space-y-2">
          <div className="chip-scroll">
            {PERSON_FILTERS.map((id) => (
              <button
                key={id}
                type="button"
                className="filter-chip"
                data-active={personFilter === id}
                onClick={() => setPersonFilter(id)}
              >
                {id === 'all'
                  ? t('all', locale)
                  : id === 'perks'
                    ? t('perks', locale)
                    : id.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="chip-scroll">
            {STAMP_FILTERS.map((id) => (
              <button
                key={id}
                type="button"
                className="filter-chip"
                data-active={stampFilter === id}
                onClick={() => setStampFilter(id)}
              >
                {id === 'all'
                  ? t('all', locale)
                  : copy.stampLabels[id as EventStamp][locale]}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="panel p-5 text-sm text-[var(--color-mute)]">{t('noEvents', locale)}</p>
        ) : (
          <ol className="space-y-3">
            {filtered.map((event) => {
              const person = peopleById.get(event.person)
              return (
                <li key={event.id}>
                  <article className="panel p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Stamp stamp={event.stamp} locale={locale} />
                      <span className="font-mono text-xs text-[var(--color-mute)]">
                        {formatEt(event.posted_at, locale)}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <p className="text-base font-semibold tracking-tight text-[var(--color-ink)]">
                        {person
                          ? localize(
                              locale,
                              person.name,
                              person.display_zh,
                              person.display_zh_cn,
                            )
                          : event.person}
                      </p>
                      <a
                        href={`https://x.com/${person?.handle ?? event.person}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-8 items-center font-mono text-xs text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                      >
                        @{person?.handle ?? event.person}
                      </a>
                    </div>

                    <blockquote className="quote mt-3 text-sm text-[var(--color-ink)] sm:text-[0.95rem]">
                      “{event.quote}”
                    </blockquote>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-mute)]">
                      {localize(locale, event.note_en, event.note_zh, event.note_zh_cn)}
                    </p>

                    <a
                      href={event.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex min-h-10 items-center font-mono text-xs text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                    >
                      {t('viewReceipt', locale)}
                    </a>
                  </article>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </section>
  )
}
