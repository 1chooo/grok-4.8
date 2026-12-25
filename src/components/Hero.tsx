import { copy, t } from '../i18n'
import { localize } from '../lib/localize'
import { pad2, useMissionElapsed } from '../hooks/useMissionElapsed'
import type { Locale, PromisesData } from '../types'

interface HeroProps {
  data: PromisesData
  locale: Locale
  holdCount: number
  onHold: () => void
  toast: string | null
}

export function Hero({ data, locale, holdCount, onHold, toast }: HeroProps) {
  const elapsed = useMissionElapsed(data.named_at)
  const windowText = localize(
    locale,
    data.latest_promise.window_text_en,
    data.latest_promise.window_text_zh,
    data.latest_promise.window_text_zh_cn,
  )

  return (
    <section className="relative overflow-hidden border-b border-[var(--color-line)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_55%)]" />
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div className="rise flex items-center justify-end border-b border-[var(--color-line)] pb-4">
          <div className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.12em] text-[var(--color-scrub)] uppercase sm:text-xs">
            <span className="status-dot" aria-hidden />
            <span>{t('scrubbed', locale)}</span>
          </div>
        </div>

        <div className="rise rise-delay-1 mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="font-mono text-[0.7rem] tracking-[0.14em] text-[var(--color-mute)] uppercase">
              {t('missionElapsed', locale)}
            </p>
            <p className="mt-2 font-mono text-[0.7rem] text-[var(--color-mute)]">
              T-0 · {copy.namedDate}
            </p>
            <div
              className="t-plus mt-4 font-display text-[clamp(2.6rem,7.2vw,5.25rem)] leading-none font-bold whitespace-nowrap text-white"
              aria-live="polite"
            >
              <span className="text-[var(--color-scrub)]">T+</span>{' '}
              <span>{elapsed.days}D</span>{' '}
              <span className="text-[var(--color-soft)]">
                {pad2(elapsed.hours)}:{pad2(elapsed.minutes)}:{pad2(elapsed.seconds)}
              </span>
            </div>
          </div>

          <div className="panel rise rise-delay-2 p-5 sm:p-6">
            <p className="font-mono text-[0.65rem] tracking-[0.14em] text-[var(--color-amber)] uppercase">
              {t('currentWindow', locale)}
            </p>
            <p className="mt-3 font-display text-2xl leading-tight font-semibold text-white sm:text-3xl">
              {windowText}
            </p>
            <p className="mt-3 font-mono text-[0.7rem] text-[var(--color-mute)]">
              DEC 24, 2026 · 5:08 PM ET
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                className="sx-btn inline-flex w-full text-sm sm:text-base"
                onClick={onHold}
              >
                {t('holdCta', locale)}
              </button>
              <div className="flex items-center justify-between gap-3 font-mono text-[0.7rem] text-[var(--color-mute)]">
                <span>{t('holdsLogged', locale)}</span>
                <span className="text-white tabular-nums">{holdCount.toLocaleString()}</span>
              </div>
              {toast ? (
                <div className="toast-pop border border-white/20 bg-white/5 px-3 py-2 font-mono text-[0.68rem] tracking-[0.04em] text-[var(--color-soft)]">
                  {toast}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
