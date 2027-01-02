import { useEffect, useMemo, useState } from 'react'
import { t } from '../i18n'
import { formatPromiseDay } from '../lib/format'
import type { Locale, Person, PromiseEvent } from '../types'

interface HeroCardsProps {
  events: PromiseEvent[]
  people: Person[]
  locale: Locale
}

interface CardLayout {
  id: string
  className: string
  tilt: string
  dx: string
  dy: string
  duration: string
  delay: string
  desktopOnly?: boolean
}

const FEATURED_LAYOUT: CardLayout[] = [
  {
    id: 'sui-2026-12-24-day',
    className: 'hero-card-pos hero-card-a',
    tilt: '-9deg',
    dx: '8px',
    dy: '-10px',
    duration: '9.5s',
    delay: '0s',
  },
  {
    id: 'sui-2026-12-17-b',
    className: 'hero-card-pos hero-card-b',
    tilt: '8deg',
    dx: '-10px',
    dy: '8px',
    duration: '11s',
    delay: '-2s',
  },
  {
    id: 'elon-2026-11-10',
    className: 'hero-card-pos hero-card-c',
    tilt: '7deg',
    dx: '9px',
    dy: '11px',
    duration: '10.5s',
    delay: '-4s',
  },
  {
    id: 'elon-2026-12-17',
    className: 'hero-card-pos hero-card-d',
    tilt: '-7deg',
    dx: '-8px',
    dy: '-9px',
    duration: '12s',
    delay: '-1.5s',
  },
  {
    id: 'spacexsi-2026-12-31',
    className: 'hero-card-pos hero-card-e',
    tilt: '-5deg',
    dx: '7px',
    dy: '10px',
    duration: '10s',
    delay: '-3s',
    desktopOnly: true,
  },
  {
    id: 'elon-2026-09-13',
    className: 'hero-card-pos hero-card-f',
    tilt: '6deg',
    dx: '-9px',
    dy: '7px',
    duration: '11.5s',
    delay: '-5s',
    desktopOnly: true,
  },
  {
    id: 'elon-2027-01-01-beta',
    className: 'hero-card-pos hero-card-g',
    tilt: '4deg',
    dx: '6px',
    dy: '-8px',
    duration: '9s',
    delay: '-2.5s',
    desktopOnly: true,
  },
]

export function HeroCards({ events, people, locale }: HeroCardsProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const peopleById = useMemo(
    () => new Map(people.map((person) => [person.id, person])),
    [people],
  )
  const eventsById = useMemo(
    () => new Map(events.map((event) => [event.id, event])),
    [events],
  )

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveId(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div
      className="hero-cards"
      onClick={() => setActiveId(null)}
    >
      {FEATURED_LAYOUT.map((layout) => {
        const event = eventsById.get(layout.id)
        if (!event) return null
        const person = peopleById.get(event.person)
        const handle = person?.handle ?? event.person
        const active = activeId === event.id

        return (
          <a
            key={event.id}
            href={event.url}
            target="_blank"
            rel="noreferrer"
            className={`hero-card ${layout.className}${layout.desktopOnly ? ' hero-card-desktop' : ''}`}
            data-active={active}
            style={{
              ['--tilt' as string]: layout.tilt,
              ['--dx' as string]: layout.dx,
              ['--dy' as string]: layout.dy,
              ['--duration' as string]: layout.duration,
              ['--delay' as string]: layout.delay,
            }}
            onClick={(click) => {
              click.stopPropagation()
              const finePointer = window.matchMedia(
                '(hover: hover) and (pointer: fine)',
              ).matches
              if (!finePointer && activeId !== event.id) {
                click.preventDefault()
                setActiveId(event.id)
              } else if (!finePointer && activeId === event.id) {
                setActiveId(null)
              }
            }}
            onFocus={() => setActiveId(event.id)}
          >
            <span className="hero-card-meta">
              <span>@{handle}</span>
              <span>{formatPromiseDay(event.posted_at, locale)}</span>
            </span>
            <span className="hero-card-quote">“{event.quote}”</span>
            <span className="hero-card-link">{t('viewReceipt', locale)}</span>
          </a>
        )
      })}
    </div>
  )
}
