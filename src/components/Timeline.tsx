import { useEffect, useMemo, useState } from 'react'
import { copy, showAllLabel, t } from '../i18n'
import { formatCompactEt, formatEt } from '../lib/format'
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
  const [showAll, setShowAll] = useState(false)
  const [openId, setOpenId] = useState<string | null>(null)
  const [previewCount, setPreviewCount] = useState(6)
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

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)')
    const apply = () => setPreviewCount(mq.matches ? 8 : 6)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  const visible = showAll ? filtered : filtered.slice(0, previewCount)
  const canToggle = filtered.length > previewCount

  function updatePersonFilter(next: PersonFilter) {
    setPersonFilter(next)
    setShowAll(false)
    setOpenId(null)
  }

  function updateStampFilter(next: StampFilter) {
    setStampFilter(next)
    setShowAll(false)
    setOpenId(null)
  }

  return (
    <section className="dash-block" id="mission-log">
      <div className="dash-shell">
        <h2 className="dash-title">{t('missionLog', locale)}</h2>

        <div className="mb-3 space-y-1.5">
          <div className="chip-scroll">
            {PERSON_FILTERS.map((id) => (
              <button
                key={id}
                type="button"
                className="filter-chip"
                data-active={personFilter === id}
                onClick={() => updatePersonFilter(id)}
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
                onClick={() => updateStampFilter(id)}
              >
                {id === 'all'
                  ? t('all', locale)
                  : copy.stampLabels[id as EventStamp][locale]}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="panel p-4 text-sm text-[var(--color-mute)]">{t('noEvents', locale)}</p>
        ) : (
          <>
            <ol className="log-grid">
              {visible.map((event) => {
                const person = peopleById.get(event.person)
                const open = openId === event.id
                const name = person
                  ? localize(
                      locale,
                      person.name,
                      person.display_zh,
                      person.display_zh_cn,
                    )
                  : event.person
                return (
                  <li key={event.id}>
                    <article className="log-card" data-open={open}>
                      <button
                        type="button"
                        className="log-toggle"
                        aria-expanded={open}
                        onClick={() => setOpenId(open ? null : event.id)}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <Stamp stamp={event.stamp} locale={locale} />
                            <span className="font-mono text-[0.68rem] text-[var(--color-mute)]">
                              {open
                                ? formatEt(event.posted_at, locale)
                                : formatCompactEt(event.posted_at, locale)}
                            </span>
                          </span>
                          <span className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="text-sm font-semibold tracking-tight text-[var(--color-ink)]">
                              {name}
                            </span>
                            <span className="font-mono text-[0.68rem] text-[var(--color-mute)]">
                              @{person?.handle ?? event.person}
                            </span>
                          </span>
                          <span
                            className={`quote mt-1.5 block text-sm text-[var(--color-ink)] ${
                              open ? '' : 'clamp-2'
                            }`}
                          >
                            “{event.quote}”
                          </span>
                        </span>
                        <span className="chevron mt-1" aria-hidden />
                      </button>

                      {open ? (
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-mute)]">
                          {localize(locale, event.note_en, event.note_zh, event.note_zh_cn)}
                        </p>
                      ) : null}

                      <a
                        href={event.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex min-h-8 items-center font-mono text-xs text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                      >
                        {t('viewReceipt', locale)}
                      </a>
                    </article>
                  </li>
                )
              })}
            </ol>

            {canToggle ? (
              <button
                type="button"
                className="sx-btn sx-btn-ghost show-more"
                onClick={() => setShowAll((value) => !value)}
              >
                {showAll ? t('showLess', locale) : showAllLabel(filtered.length, locale)}
              </button>
            ) : null}
          </>
        )}
      </div>
    </section>
  )
}
