import { useEffect, useMemo, useState } from 'react'
import { copy, showAllLabel, t } from '../i18n'
import { formatMonthEt } from '../lib/format'
import type {
  EventStamp,
  Locale,
  Person,
  PersonFilter,
  PromiseEvent,
  StampFilter,
} from '../types'
import { XPostCard } from './XPostCard'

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

function monthKey(iso: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
  }).format(new Date(iso))
}

export function Timeline({ events, people, locale }: TimelineProps) {
  const [personFilter, setPersonFilter] = useState<PersonFilter>('all')
  const [stampFilter, setStampFilter] = useState<StampFilter>('all')
  const [monthFilter, setMonthFilter] = useState<string>('all')
  const [showAll, setShowAll] = useState(false)
  const [openId, setOpenId] = useState<string | null>(null)
  const [previewCount, setPreviewCount] = useState(5)
  const peopleById = useMemo(
    () => new Map(people.map((p) => [p.id, p])),
    [people],
  )
  const eventsById = useMemo(
    () => new Map(events.map((event) => [event.id, event])),
    [events],
  )

  const sorted = useMemo(
    () =>
      [...events].sort(
        (a, b) => new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime(),
      ),
    [events],
  )

  const months = useMemo(() => {
    const keys = [...new Set(sorted.map((event) => monthKey(event.posted_at)))]
    return keys.sort()
  }, [sorted])

  const matchesPerson = (event: PromiseEvent, filter: PersonFilter) =>
    filter === 'all'
      ? true
      : filter === 'perks'
        ? event.stamp === 'perk' || event.type === 'perk'
        : event.person === filter

  const filtered = useMemo(() => {
    return sorted.filter((event) => {
      const personOk = matchesPerson(event, personFilter)
      const stampOk = stampFilter === 'all' ? true : event.stamp === stampFilter
      const monthOk = monthFilter === 'all' ? true : monthKey(event.posted_at) === monthFilter
      return personOk && stampOk && monthOk
    })
  }, [sorted, personFilter, stampFilter, monthFilter])

  const personCounts = useMemo(() => {
    const counts = new Map<PersonFilter, number>()
    for (const id of PERSON_FILTERS) {
      counts.set(
        id,
        sorted.filter((event) => {
          const stampOk = stampFilter === 'all' ? true : event.stamp === stampFilter
          const monthOk =
            monthFilter === 'all' ? true : monthKey(event.posted_at) === monthFilter
          return matchesPerson(event, id) && stampOk && monthOk
        }).length,
      )
    }
    return counts
  }, [sorted, stampFilter, monthFilter])

  const stampCounts = useMemo(() => {
    const counts = new Map<StampFilter, number>()
    for (const id of STAMP_FILTERS) {
      counts.set(
        id,
        sorted.filter((event) => {
          const personOk = matchesPerson(event, personFilter)
          const stampOk = id === 'all' ? true : event.stamp === id
          const monthOk =
            monthFilter === 'all' ? true : monthKey(event.posted_at) === monthFilter
          return personOk && stampOk && monthOk
        }).length,
      )
    }
    return counts
  }, [sorted, personFilter, monthFilter])

  const monthCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const key of months) {
      counts.set(
        key,
        sorted.filter((event) => {
          const personOk = matchesPerson(event, personFilter)
          const stampOk = stampFilter === 'all' ? true : event.stamp === stampFilter
          return personOk && stampOk && monthKey(event.posted_at) === key
        }).length,
      )
    }
    return counts
  }, [sorted, months, personFilter, stampFilter])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)')
    const apply = () => setPreviewCount(mq.matches ? 4 : 3)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  const visible = showAll ? filtered : filtered.slice(0, previewCount)
  const canToggle = filtered.length > previewCount

  function resetView() {
    setShowAll(false)
    setOpenId(null)
  }

  function updatePersonFilter(next: PersonFilter) {
    setPersonFilter(next)
    resetView()
  }

  function updateStampFilter(next: StampFilter) {
    setStampFilter(next)
    resetView()
  }

  function updateMonthFilter(next: string) {
    setMonthFilter(next)
    resetView()
  }

  function clearFilters() {
    setPersonFilter('all')
    setStampFilter('all')
    setMonthFilter('all')
    resetView()
  }

  const filtersClear =
    personFilter === 'all' && stampFilter === 'all' && monthFilter === 'all'

  const personLabel = (id: PersonFilter) =>
    id === 'all' ? t('all', locale) : id === 'perks' ? t('perks', locale) : id.toUpperCase()

  const stampLabel = (id: StampFilter) =>
    id === 'all' ? t('all', locale) : copy.stampLabels[id as EventStamp][locale]

  return (
    <section className="dash-block" id="mission-log">
      <div className="dash-shell">
        <h2 className="dash-title">{t('missionLog', locale)}</h2>

        <div className="log-layout">
          <aside className="log-rail">
            <FilterGroup
              items={PERSON_FILTERS.map((id) => ({
                id,
                label: personLabel(id),
                count: personCounts.get(id) ?? 0,
                active: personFilter === id,
                onClick: () => updatePersonFilter(id),
              }))}
            />
            <FilterGroup
              items={STAMP_FILTERS.map((id) => ({
                id,
                label: stampLabel(id),
                count: stampCounts.get(id) ?? 0,
                active: stampFilter === id,
                onClick: () => updateStampFilter(id),
              }))}
            />
            <FilterGroup
              items={[
                {
                  id: 'all',
                  label: t('all', locale),
                  count: sorted.filter((event) => {
                    const personOk = matchesPerson(event, personFilter)
                    const stampOk = stampFilter === 'all' ? true : event.stamp === stampFilter
                    return personOk && stampOk
                  }).length,
                  active: monthFilter === 'all',
                  onClick: () => updateMonthFilter('all'),
                },
                ...months.map((key) => ({
                  id: key,
                  label: formatMonthEt(`${key}-01T12:00:00-05:00`, locale),
                  count: monthCounts.get(key) ?? 0,
                  active: monthFilter === key,
                  onClick: () => updateMonthFilter(key),
                })),
              ]}
            />
          </aside>

          <div className="log-main">
            <div className="log-pills">
              <div className="chip-scroll log-pill-row">
                {PERSON_FILTERS.map((id) => (
                  <button
                    key={`person-${id}`}
                    type="button"
                    className="filter-chip"
                    data-active={id === 'all' ? filtersClear : personFilter === id}
                    onClick={() =>
                      id === 'all' ? clearFilters() : updatePersonFilter(id)
                    }
                  >
                    {personLabel(id)}
                    <span className="chip-count">
                      {id === 'all' ? sorted.length : (personCounts.get(id) ?? 0)}
                    </span>
                  </button>
                ))}
                <span className="log-pill-split" aria-hidden />
                {STAMP_FILTERS.filter((id) => id !== 'all').map((id) => (
                  <button
                    key={`stamp-${id}`}
                    type="button"
                    className="filter-chip"
                    data-active={stampFilter === id}
                    onClick={() =>
                      updateStampFilter(stampFilter === id ? 'all' : id)
                    }
                  >
                    {stampLabel(id)}
                    <span className="chip-count">{stampCounts.get(id) ?? 0}</span>
                  </button>
                ))}
                <span className="log-pill-split" aria-hidden />
                {months.map((key) => (
                  <button
                    key={`month-${key}`}
                    type="button"
                    className="filter-chip"
                    data-active={monthFilter === key}
                    onClick={() =>
                      updateMonthFilter(monthFilter === key ? 'all' : key)
                    }
                  >
                    {formatMonthEt(`${key}-01T12:00:00-05:00`, locale)}
                    <span className="chip-count">{monthCounts.get(key) ?? 0}</span>
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <p className="panel p-4 text-sm text-[var(--color-mute)]">{t('noEvents', locale)}</p>
            ) : (
              <>
                <ol className="log-feed" data-scroll={showAll}>
                  {visible.map((event) => {
                    const person = peopleById.get(event.person)
                    const open = openId === event.id
                    return (
                      <li key={event.id}>
                        <XPostCard
                          event={event}
                          person={person}
                          locale={locale}
                          open={open}
                          eventsById={eventsById}
                          peopleById={peopleById}
                          onToggle={() => setOpenId(open ? null : event.id)}
                        />
                      </li>
                    )
                  })}
                </ol>

                {canToggle ? (
                  <button
                    type="button"
                    className="sx-btn sx-btn-ghost show-more"
                    onClick={() => {
                      setShowAll((value) => !value)
                      setOpenId(null)
                    }}
                  >
                    {showAll ? t('showLess', locale) : showAllLabel(filtered.length, locale)}
                  </button>
                ) : null}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function FilterGroup({
  items,
}: {
  items: Array<{
    id: string
    label: string
    count: number
    active: boolean
    onClick: () => void
  }>
}) {
  return (
    <div className="log-rail-group">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className="log-rail-btn"
          data-active={item.active}
          onClick={item.onClick}
        >
          <span>{item.label}</span>
          <span className="chip-count">{item.count}</span>
        </button>
      ))}
    </div>
  )
}
