import { copy } from '../i18n'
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
        <header className="mb-8">
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            {copy.scoreboard[locale]}
          </h2>
          <p className="mt-2 text-sm text-[var(--color-mute)] sm:text-base">
            {copy.scoreboardSub[locale]}
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-3">
          {cards.map((person) => {
            const isPoteto = person.id === 'poteto'
            const isSui = person.id === 'sui'
            return (
              <article
                key={person.id}
                className={`panel relative overflow-hidden p-5 ${
                  isPoteto ? 'ring-1 ring-[var(--color-cyan)]/30' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl font-semibold text-white">
                      {locale === 'zh' ? person.display_zh : person.name}
                    </p>
                    <a
                      href={`https://x.com/${person.handle}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block font-mono text-xs text-[var(--color-cyan)] hover:underline"
                    >
                      @{person.handle}
                    </a>
                  </div>
                  <span
                    className={`font-mono text-[0.6rem] tracking-[0.08em] uppercase ${
                      person.official
                        ? 'text-[var(--color-mute)]'
                        : 'text-[var(--color-amber)]'
                    }`}
                  >
                    {person.official ? copy.official[locale] : copy.community[locale]}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-mute)]">
                  {locale === 'zh' ? person.role_zh : person.role_en}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-mute)]">
                  {locale === 'zh' ? person.bio_zh : person.bio_en}
                </p>

                {isSui ? (
                  <p className="mt-3 inline-flex border border-[var(--color-amber)]/40 px-2 py-1 font-mono text-[0.65rem] tracking-[0.06em] text-[var(--color-amber)] uppercase">
                    {copy.communityNote[locale]}
                  </p>
                ) : null}

                {isPoteto ? (
                  <p className="mt-3 inline-flex border border-[var(--color-cyan)]/40 px-2 py-1 font-mono text-[0.65rem] tracking-[0.06em] text-[var(--color-cyan)] uppercase">
                    {copy.potetoBadge[locale]}
                  </p>
                ) : null}

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[var(--color-line)] pt-4">
                  <Stat
                    label={copy.promises[locale]}
                    value={person.scoreboard.promises}
                    accent={isPoteto ? 'cyan' : 'white'}
                  />
                  <Stat
                    label={copy.scrubs[locale]}
                    value={person.scoreboard.scrubs}
                    accent={person.scoreboard.scrubs > 0 ? 'scrub' : 'cyan'}
                  />
                  <Stat
                    label={copy.pivots[locale]}
                    value={person.scoreboard.pivots}
                    accent={person.scoreboard.pivots > 0 ? 'amber' : 'mute'}
                  />
                </div>
                <p className="mt-4 font-mono text-[0.68rem] leading-relaxed text-[var(--color-mute)]">
                  {locale === 'zh' ? person.scoreboard.note_zh : person.scoreboard.note_en}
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
  accent: 'white' | 'scrub' | 'amber' | 'cyan' | 'mute'
}) {
  const color =
    accent === 'scrub'
      ? 'text-[var(--color-scrub)]'
      : accent === 'amber'
        ? 'text-[var(--color-amber)]'
        : accent === 'cyan'
          ? 'text-[var(--color-cyan)]'
          : accent === 'mute'
            ? 'text-[var(--color-mute)]'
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
