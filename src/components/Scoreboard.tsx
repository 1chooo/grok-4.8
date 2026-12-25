import { t } from '../i18n'
import { localize } from '../lib/localize'
import type { Locale, Person } from '../types'

interface ScoreboardProps {
  people: Person[]
  locale: Locale
}

const FEATURED = ['elon', 'sui', 'poteto'] as const

export function Scoreboard({ people, locale }: ScoreboardProps) {
  const cards = FEATURED.map((id) => people.find((p) => p.id === id)).filter(
    Boolean,
  ) as Person[]

  return (
    <section className="border-b border-[var(--color-line)] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 font-display text-2xl font-semibold text-white sm:text-3xl">
          {t('scoreboard', locale)}
        </h2>

        <div className="grid gap-4 lg:grid-cols-3">
          {cards.map((person) => {
            const isPoteto = person.id === 'poteto'
            return (
              <article key={person.id} className="panel p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl font-semibold text-white">
                      {localize(locale, person.name, person.display_zh, person.display_zh_cn)}
                    </p>
                    <a
                      href={`https://x.com/${person.handle}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block font-mono text-xs text-[var(--color-link)] hover:text-white"
                    >
                      @{person.handle}
                    </a>
                  </div>
                  <span
                    className={`font-mono text-[0.6rem] tracking-[0.08em] uppercase ${
                      person.official ? 'text-[var(--color-mute)]' : 'text-[var(--color-amber)]'
                    }`}
                  >
                    {person.official ? t('official', locale) : t('community', locale)}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-mute)]">
                  {localize(locale, person.role_en, person.role_zh, person.role_zh_cn)}
                </p>

                {isPoteto ? (
                  <p className="mt-3 inline-flex border border-white/20 px-2 py-1 font-mono text-[0.65rem] tracking-[0.06em] text-[var(--color-soft)] uppercase">
                    {t('potetoBadge', locale)}
                  </p>
                ) : null}

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[var(--color-line)] pt-4">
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
                </div>
                <p className="mt-4 font-mono text-[0.7rem] leading-relaxed text-[var(--color-mute)]">
                  {localize(
                    locale,
                    person.scoreboard.note_en,
                    person.scoreboard.note_zh,
                    person.scoreboard.note_zh_cn,
                  )}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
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
      ? 'text-[var(--color-scrub)]'
      : accent === 'amber'
        ? 'text-[var(--color-amber)]'
        : 'text-white'

  return (
    <div>
      <p className="font-mono text-[0.6rem] tracking-[0.08em] text-[var(--color-mute)] uppercase">
        {label}
      </p>
      <p className={`mt-1 font-display text-3xl font-bold ${color}`}>{value}</p>
    </div>
  )
}
