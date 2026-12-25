import { useState } from 'react'
import { t } from '../i18n'
import { localize } from '../lib/localize'
import type { Locale, Person } from '../types'

interface ScoreboardProps {
  people: Person[]
  locale: Locale
}

const FEATURED = ['elon', 'sui', 'poteto'] as const

export function Scoreboard({ people, locale }: ScoreboardProps) {
  const [openId, setOpenId] = useState<string | null>(null)
  const cards = FEATURED.map((id) => people.find((p) => p.id === id)).filter(
    Boolean,
  ) as Person[]

  return (
    <section className="dash-block" id="scoreboard">
      <div className="dash-shell">
        <h2 className="dash-title">{t('scoreboard', locale)}</h2>

        <div className="score-grid">
          {cards.map((person) => (
            <ScoreCard
              key={`card-${person.id}`}
              person={person}
              locale={locale}
              open={openId === person.id}
              onToggle={() =>
                setOpenId((current) => (current === person.id ? null : person.id))
              }
            />
          ))}
        </div>

        <div className="score-table">
          <div className="score-head" aria-hidden>
            <span />
            <span>{t('promises', locale)}</span>
            <span>{t('scrubs', locale)}</span>
            <span>{t('pivots', locale)}</span>
            <span />
          </div>

          {cards.map((person) => {
            const open = openId === person.id
            return (
              <article key={person.id} className="score-row" data-open={open}>
                <button
                  type="button"
                  className="score-toggle"
                  aria-expanded={open}
                  onClick={() =>
                    setOpenId((current) => (current === person.id ? null : person.id))
                  }
                >
                  <span className="score-name">
                    {localize(locale, person.name, person.display_zh, person.display_zh_cn)}
                  </span>
                  <span className="score-num">{person.scoreboard.promises}</span>
                  <span
                    className={`score-num ${
                      person.scoreboard.scrubs > 0 ? 'text-red-400' : ''
                    }`}
                  >
                    {person.scoreboard.scrubs}
                  </span>
                  <span
                    className={`score-num ${
                      person.scoreboard.pivots > 0 ? 'text-amber-300' : ''
                    }`}
                  >
                    {person.scoreboard.pivots}
                  </span>
                  <span className="chevron" aria-hidden />
                </button>
                {open ? <ScoreDetail person={person} locale={locale} /> : null}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ScoreCard({
  person,
  locale,
  open,
  onToggle,
}: {
  person: Person
  locale: Locale
  open: boolean
  onToggle: () => void
}) {
  return (
    <article className="score-card" data-open={open}>
      <button
        type="button"
        className="score-card-toggle"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="flex items-start justify-between gap-2">
          <span className="text-[0.98rem] font-semibold tracking-tight text-[var(--color-ink)]">
            {localize(locale, person.name, person.display_zh, person.display_zh_cn)}
          </span>
          <span className="chevron" aria-hidden />
        </span>
        <span className="score-card-stats">
          <Stat label={t('promises', locale)} value={person.scoreboard.promises} />
          <Stat
            label={t('scrubs', locale)}
            value={person.scoreboard.scrubs}
            accent={person.scoreboard.scrubs > 0 ? 'scrub' : undefined}
          />
          <Stat
            label={t('pivots', locale)}
            value={person.scoreboard.pivots}
            accent={person.scoreboard.pivots > 0 ? 'amber' : undefined}
          />
        </span>
      </button>
      {open ? <ScoreDetail person={person} locale={locale} /> : null}
    </article>
  )
}

function ScoreDetail({ person, locale }: { person: Person; locale: Locale }) {
  const isPoteto = person.id === 'poteto'
  return (
    <div className="score-detail">
      <div className="flex flex-wrap items-center gap-1.5">
        <a
          href={`https://x.com/${person.handle}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-8 items-center font-mono text-[0.68rem] text-[var(--color-mute)] hover:text-[var(--color-ink)]"
        >
          @{person.handle}
        </a>
        <span
          className={`rounded-full px-2 py-0.5 font-mono text-[0.62rem] ${
            person.official
              ? 'bg-[var(--color-hover)] text-[var(--color-mute)]'
              : 'bg-amber-500/12 text-amber-300'
          }`}
        >
          {person.official ? t('official', locale) : t('community', locale)}
        </span>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-mute)]">
        {localize(locale, person.role_en, person.role_zh, person.role_zh_cn)}
      </p>
      {isPoteto ? (
        <p className="mt-2 inline-flex rounded-full bg-[var(--color-hover)] px-2 py-0.5 font-mono text-[0.62rem] text-[var(--color-soft)]">
          {t('potetoBadge', locale)}
        </p>
      ) : null}
      <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-[var(--color-mute)]">
        {localize(
          locale,
          person.scoreboard.note_en,
          person.scoreboard.note_zh,
          person.scoreboard.note_zh_cn,
        )}
      </p>
    </div>
  )
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string
  value: number
  accent?: 'scrub' | 'amber'
}) {
  const color =
    accent === 'scrub'
      ? 'text-red-400'
      : accent === 'amber'
        ? 'text-amber-300'
        : 'text-[var(--color-ink)]'

  return (
    <span>
      <span className="block font-mono text-[0.65rem] text-[var(--color-mute)]">{label}</span>
      <span className={`mt-0.5 block font-mono text-2xl font-medium tracking-tight ${color}`}>
        {value}
      </span>
    </span>
  )
}
