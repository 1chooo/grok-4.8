import { copy } from '../i18n'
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
  const windowText =
    locale === 'zh'
      ? data.latest_promise.window_text_zh
      : data.latest_promise.window_text_en

  return (
    <section className="relative overflow-hidden border-b border-[var(--color-line)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,59,48,0.12),transparent_55%)]" />
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div className="rise flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-line)] pb-4">
          <div className="font-display text-sm text-[var(--color-mute)] sm:text-base">
            {copy.brand}
          </div>
          <div className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.12em] text-[var(--color-scrub)] uppercase sm:text-xs">
            <span className="status-dot" aria-hidden />
            <span>
              {copy.launchStatus[locale]}: {copy.scrubbed[locale]}
            </span>
          </div>
        </div>

        <div className="rise rise-delay-1 mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="font-mono text-[0.7rem] tracking-[0.14em] text-[var(--color-mute)] uppercase">
              {copy.missionElapsed[locale]} · {copy.sinceNamed[locale]}
            </p>
            <p className="mt-2 font-mono text-[0.65rem] text-[var(--color-mute)]">
              T-0 · {copy.namedDate[locale]}
            </p>
            <div
              className="t-plus mt-4 font-display text-[clamp(3.4rem,12vw,7.5rem)] leading-none font-bold text-white"
              aria-live="polite"
            >
              <span className="text-[var(--color-scrub)]">T+</span>{' '}
              <span>{elapsed.days}D</span>{' '}
              <span className="text-[var(--color-mute)]">
                {pad2(elapsed.hours)}:{pad2(elapsed.minutes)}:{pad2(elapsed.seconds)}
              </span>
            </div>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-mute)] sm:text-lg">
              {locale === 'zh'
                ? '從第一次被命名到現在——每一次「這週／下週／聖誕後」都還在任務日誌裡。'
                : 'From first naming to now — every “this week / next week / after Christmas” is still in the mission log.'}
            </p>
          </div>

          <div className="panel rise rise-delay-2 p-5 sm:p-6">
            <p className="font-mono text-[0.65rem] tracking-[0.14em] text-[var(--color-amber)] uppercase">
              {copy.currentWindow[locale]}
            </p>
            <p className="mt-3 font-display text-2xl leading-tight font-semibold text-white sm:text-3xl">
              {windowText}
            </p>
            <p className="mt-3 font-mono text-[0.7rem] text-[var(--color-mute)]">
              PROMISED · DEC 24, 2026 · 5:08 PM ET
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                className="sx-btn inline-flex w-full text-sm sm:text-base"
                onClick={onHold}
              >
                {copy.holdCta[locale]}
              </button>
              <div className="flex items-center justify-between gap-3 font-mono text-[0.7rem] text-[var(--color-mute)]">
                <span>{copy.holdsLogged[locale]}</span>
                <span className="text-white tabular-nums">{holdCount.toLocaleString()}</span>
              </div>
              {toast ? (
                <div className="toast-pop border border-[var(--color-scrub)]/50 bg-[rgba(255,59,48,0.08)] px-3 py-2 font-mono text-[0.68rem] tracking-[0.04em] text-[var(--color-scrub)]">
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
