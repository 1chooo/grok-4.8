import { useMemo, useState } from 'react'
import { copy } from '../i18n'
import { formatEt } from '../lib/format'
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
        <header className="mb-8">
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            {copy.missionLog[locale]}
          </h2>
          <p className="mt-2 text-sm text-[var(--color-mute)] sm:text-base">
            {copy.missionLogSub[locale]}
          </p>
        </header>

        <div className="mb-6 space-y-4">
          <FilterRow
            label={copy.filterPerson[locale]}
            options={PERSON_FILTERS.map((id) => ({
              id,
              label:
                id === 'all'
                  ? copy.all[locale]
                  : id === 'perks'
                    ? copy.perks[locale]
                    : id === 'elon'
                      ? 'ELON'
                      : id === 'sui'
                        ? 'SUI'
                        : 'POTETO',
            }))}
            value={personFilter}
            onChange={(v) => setPersonFilter(v as PersonFilter)}
          />
          <FilterRow
            label={copy.filterType[locale]}
            options={STAMP_FILTERS.map((id) => ({
              id,
              label:
                id === 'all'
                  ? copy.all[locale]
                  : copy.stampLabels[id as EventStamp][locale],
            }))}
            value={stampFilter}
            onChange={(v) => setStampFilter(v as StampFilter)}
          />
        </div>

        <div className="mb-4 font-mono text-[0.7rem] tracking-[0.08em] text-[var(--color-mute)] uppercase">
          {filtered.length} EVENTS
        </div>

        {filtered.length === 0 ? (
          <p className="panel p-6 text-sm text-[var(--color-mute)]">{copy.noEvents[locale]}</p>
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
                          ? locale === 'zh'
                            ? person.display_zh
                            : person.name
                          : event.person}
                      </p>
                      <a
                        href={`https://x.com/${person?.handle ?? event.person}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs text-[var(--color-cyan)] hover:underline"
                      >
                        @{person?.handle ?? event.person}
                      </a>
                      {person ? (
                        <span className="font-mono text-[0.6rem] tracking-[0.06em] text-[var(--color-mute)] uppercase">
                          {person.official
                            ? copy.official[locale]
                            : copy.community[locale]}
                        </span>
                      ) : null}
                    </div>

                    <blockquote className="mt-3 border-l-2 border-[var(--color-line)] pl-3 text-sm leading-relaxed text-white sm:text-[0.95rem]">
                      “{event.quote}”
                    </blockquote>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-mute)]">
                      {locale === 'zh' ? event.note_zh : event.note_en}
                    </p>

                    {event.promised_window ? (
                      <p className="mt-3 font-mono text-[0.68rem] tracking-[0.04em] text-[var(--color-amber)]">
                        WINDOW · {event.promised_window.text}
                      </p>
                    ) : null}

                    <a
                      href={event.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex font-mono text-[0.68rem] tracking-[0.06em] text-[var(--color-cyan)] uppercase hover:underline"
                    >
                      {copy.viewReceipt[locale]}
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

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { id: string; label: string }[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <span className="w-20 shrink-0 font-mono text-[0.65rem] tracking-[0.1em] text-[var(--color-mute)] uppercase">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="filter-chip"
            data-active={value === option.id}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
