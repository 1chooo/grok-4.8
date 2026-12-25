import { copy, t } from '../i18n'
import type { Locale } from '../types'

interface SiteHeaderProps {
  locale: Locale
  locales: Locale[]
  onSetLocale: (locale: Locale) => void
  snowEnabled: boolean
  onToggleSnow: () => void
}

const LOCALE_LABEL: Record<Locale, string> = {
  en: 'EN',
  'zh-TW': '繁中',
  'zh-CN': '简中',
}

export function SiteHeader({
  locale,
  locales,
  onSetLocale,
  snowEnabled,
  onToggleSnow,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[rgba(9,9,11,0.94)] backdrop-blur-xl">
      <div className="dash-shell flex items-center justify-between gap-2 py-2.5">
        <a
          href="#top"
          className="shrink-0 text-[0.95rem] font-semibold tracking-tight text-[var(--color-ink)]"
        >
          {copy.brand}
        </a>
        <div className="flex min-w-0 items-center gap-1.5">
          <div
            className="flex items-center rounded-full bg-[var(--color-elevated)] p-0.5"
            role="group"
            aria-label="Language"
          >
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                className="min-h-11 min-w-11 rounded-full px-2.5 text-xs font-medium transition-colors"
                style={{
                  background: locale === code ? 'var(--color-hover)' : 'transparent',
                  color: locale === code ? 'var(--color-ink)' : 'var(--color-mute)',
                }}
                onClick={() => onSetLocale(code)}
              >
                {LOCALE_LABEL[code]}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="sx-btn sx-btn-ghost inline-flex h-11 w-11 shrink-0 items-center justify-center p-0"
            data-active={snowEnabled}
            onClick={onToggleSnow}
            aria-pressed={snowEnabled}
            aria-label={t('snowOn', locale)}
            title={t('snowOn', locale)}
          >
            <SnowIcon />
          </button>
        </div>
      </div>
    </header>
  )
}

function SnowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M9 1.6v14.8M2.2 5.1l13.6 7.8M15.8 5.1 2.2 12.9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M9 1.6 7.3 3.5M9 1.6l1.7 1.9M9 16.4 7.3 14.5M9 16.4l1.7-1.9M2.2 5.1l2.4.15M2.2 5.1l.2 2.4M15.8 5.1l-2.4.15M15.8 5.1l-.2 2.4M2.2 12.9l2.4-.15M2.2 12.9l.2-2.4M15.8 12.9l-2.4-.15M15.8 12.9l-.2-2.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  )
}
