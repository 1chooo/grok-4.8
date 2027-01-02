import { hypeHeadline, t } from '../i18n'
import { formatPromiseDay } from '../lib/format'
import { localize } from '../lib/localize'
import { pad2, useMissionElapsed } from '../hooks/useMissionElapsed'
import type { Locale, PromisesData } from '../types'
import { HeroCards } from './HeroCards'
import { HeroDither } from './HeroDither'

interface HeroProps {
  data: PromisesData
  locale: Locale
  holdCount: number
  onHold: () => void
  toast: string | null
}

export function Hero({ data, locale, holdCount, onHold, toast }: HeroProps) {
  const landed = data.status === 'landed_as_grok_5'
  const elapsed = useMissionElapsed(data.named_at, landed ? data.released_at : null)
  const windowText = localize(
    locale,
    data.latest_promise.window_text_en,
    data.latest_promise.window_text_zh,
    data.latest_promise.window_text_zh_cn,
  )
  const latestEvent = data.events.find(
    (event) => event.id === data.latest_promise.event_id,
  )
  const latestPerson = data.people.find(
    (person) => person.id === latestEvent?.person,
  )
  const handle = latestPerson?.handle ?? 'elonmusk'
  const promisedDay = formatPromiseDay(data.latest_promise.promised_at, locale)

  return (
    <section className="hero-stage relative overflow-hidden border-b border-[var(--color-line)]">
      <HeroDither />
      <HeroCards events={data.events} people={data.people} locale={locale} />

      <div className="page-shell pointer-events-none relative z-10 flex min-h-[calc(100svh-4.35rem)] flex-col items-center justify-center py-16 text-center sm:py-20">
        <div className="rise flex flex-col items-center gap-4">
          <div className="hero-status" role="status" data-landed={landed}>
            <span className="status-dot" aria-hidden />
            <span>{landed ? t('landedStatus', locale) : t('scrubbed', locale)}</span>
          </div>

          <h1 className="text-[clamp(2.05rem,8.4vw,3.85rem)] leading-[0.98] font-semibold tracking-tight text-[var(--color-ink)]">
            {landed ? (
              t('landedHeadline', locale)
            ) : locale === 'en' ? (
              <>
                {elapsed.days} days of
                <br />
                Grok 4.8 hype.
              </>
            ) : (
              hypeHeadline(elapsed.days, locale)
            )}
          </h1>
          {landed ? (
            <p className="max-w-xl text-[1.02rem] leading-snug text-[var(--color-soft)] sm:text-lg">
              {t('landedSubline', locale)}
            </p>
          ) : null}
        </div>

        <p
          className="t-plus rise rise-delay-1 mt-5 text-[clamp(1.05rem,4.8vw,1.7rem)] leading-none font-medium whitespace-nowrap text-[var(--color-ink)]"
          aria-live={landed ? 'off' : 'polite'}
        >
          <span className="text-red-400">T+</span>{' '}
          <span>
            {elapsed.days}d {pad2(elapsed.hours)}h {pad2(elapsed.minutes)}m{' '}
            {pad2(elapsed.seconds)}s
          </span>
        </p>

        <div className="rise rise-delay-2 pointer-events-auto mt-5 w-full rounded-2xl border border-[var(--color-line)] bg-[rgba(17,17,19,0.82)] px-4 py-3.5 text-left backdrop-blur-md sm:px-5">
          <p className="text-[1.05rem] leading-snug font-semibold tracking-tight text-[var(--color-ink)] sm:text-xl">
            {windowText}
          </p>
          <p className="mt-2 font-mono text-xs text-[var(--color-mute)]">
            @{handle} · {promisedDay}
          </p>
        </div>

        <div className="rise rise-delay-2 pointer-events-auto mt-5 w-full">
          <button
            type="button"
            className="sx-btn inline-flex min-h-12 w-full text-[0.95rem]"
            onClick={onHold}
          >
            {landed ? t('holdCtaLanded', locale) : t('holdCta', locale)}
          </button>
          {holdCount > 0 ? (
            <div className="mt-3 flex items-center justify-between gap-3 font-mono text-xs text-[var(--color-mute)]">
              <span>{t('holdsLogged', locale)}</span>
              <span className="text-[var(--color-ink)] tabular-nums">
                {holdCount.toLocaleString()}
              </span>
            </div>
          ) : null}
          {toast ? (
            <div className="toast-pop mt-3 rounded-xl bg-[var(--color-hover)] px-3 py-2 font-mono text-xs text-[var(--color-soft)]">
              {toast}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
