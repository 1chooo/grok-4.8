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

const PERSON_FILTERS: PersonFilter[] = ['all', 'elon', 'sui', 'poteto', 'perks']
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
    <section className="border-b border-[var(--color-line)] py-14" id="mission-log">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 font-display text-2xl font-semibold text-white sm:text-3xl">
          {t('missionLog', locale)}
        </h2>

        <div className="mb-6 space-y-3">
          <div className="flex flex-wrap gap-2">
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
          <div className="flex flex-wrap gap-2">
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
          <p className="panel p-6 text-sm text-[var(--color-mute)]">{t('noEvents', locale)}</p>
        ) : (
          <ol className="relative space-y-4 border-l border-[var(--color-line)] pl-5 sm:pl-6">
            {filtered.map((event) => {
              const person = peopleById.get(event.person)
              return (
                <li key={event.id} className="relative">
                  <span className="absolute top-5 -left-[1.45rem] h-2.5 w-2.5 border border-white bg-black sm:-left-[1.7rem]" />
                  <article className="panel p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Stamp stamp={event.stamp} locale={locale} />
                      <span className="font-mono text-[0.65rem] text-[var(--color-mute)]">
                        {formatEt(event.posted_at, locale)}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <p className="font-display text-lg font-semibold text-white">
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
                        className="font-mono text-xs text-[var(--color-link)] hover:text-white"
                      >
                        @{person?.handle ?? event.person}
                      </a>
                    </div>

                    <blockquote className="mt-3 border-l-2 border-[var(--color-line)] pl-3 text-sm leading-relaxed text-white sm:text-[0.95rem]">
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
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </section>
  )
}
