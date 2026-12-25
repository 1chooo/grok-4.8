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
        <h2 className="mb-8 text-2xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">
          {t('scoreboard', locale)}
        </h2>

        <div className="grid gap-4 lg:grid-cols-3">
          {cards.map((person) => {
            const isPoteto = person.id === 'poteto'
            return (
              <article key={person.id} className="panel p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold tracking-tight text-[var(--color-ink)]">
                      {localize(locale, person.name, person.display_zh, person.display_zh_cn)}
                    </p>
                    <a
                      href={`https://x.com/${person.handle}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block font-mono text-xs text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                    >
                      @{person.handle}
                    </a>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[0.65rem] ${
                      person.official
                        ? 'bg-[var(--color-hover)] text-[var(--color-mute)]'
                        : 'bg-amber-500/12 text-amber-300'
                    }`}
                  >
                    {person.official ? t('official', locale) : t('community', locale)}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-mute)]">
                  {localize(locale, person.role_en, person.role_zh, person.role_zh_cn)}
                </p>

                {isPoteto ? (
                  <p className="mt-3 inline-flex rounded-full bg-[var(--color-hover)] px-2.5 py-1 font-mono text-[0.65rem] text-[var(--color-soft)]">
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
                <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--color-mute)]">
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
      ? 'text-red-400'
      : accent === 'amber'
        ? 'text-amber-300'
        : 'text-[var(--color-ink)]'

  return (
    <div>
      <p className="font-mono text-[0.65rem] text-[var(--color-mute)]">{label}</p>
      <p className={`mt-1 font-mono text-3xl font-medium tracking-tight ${color}`}>{value}</p>
    </div>
  )
}
