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
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div className="rise flex items-center justify-end pb-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-500/12 px-2.5 py-1 font-mono text-[0.7rem] text-red-400">
            <span className="status-dot" aria-hidden />
            <span>{t('scrubbed', locale)}</span>
          </div>
        </div>

        <div className="rise rise-delay-1 mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="font-mono text-xs text-[var(--color-mute)]">
              {t('missionElapsed', locale)}
            </p>
            <p className="mt-2 font-mono text-xs text-[var(--color-mute)]">
              T-0 · {copy.namedDate}
            </p>
            <div
              className="t-plus mt-5 text-[clamp(2.4rem,6.5vw,4.75rem)] leading-none font-medium whitespace-nowrap text-[var(--color-ink)]"
              aria-live="polite"
            >
              <span className="text-red-400">T+</span>{' '}
              <span>{elapsed.days}D</span>{' '}
              <span className="text-[var(--color-mute)]">
                {pad2(elapsed.hours)}:{pad2(elapsed.minutes)}:{pad2(elapsed.seconds)}
              </span>
            </div>
          </div>

          <div className="panel rise rise-delay-2 p-5 sm:p-6">
            <p className="font-mono text-xs text-amber-300">
              {t('currentWindow', locale)}
            </p>
            <p className="mt-3 text-xl leading-snug font-semibold tracking-tight text-[var(--color-ink)] sm:text-2xl">
              {windowText}
            </p>
            <p className="mt-3 font-mono text-xs text-[var(--color-mute)]">
              DEC 24, 2026 · 5:08 PM ET
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <button type="button" className="sx-btn inline-flex w-full" onClick={onHold}>
                {t('holdCta', locale)}
              </button>
              <div className="flex items-center justify-between gap-3 font-mono text-xs text-[var(--color-mute)]">
                <span>{t('holdsLogged', locale)}</span>
                <span className="text-[var(--color-ink)] tabular-nums">
                  {holdCount.toLocaleString()}
                </span>
              </div>
              {toast ? (
                <div className="toast-pop rounded-xl bg-[var(--color-hover)] px-3 py-2 font-mono text-xs text-[var(--color-soft)]">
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
