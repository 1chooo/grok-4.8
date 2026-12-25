import { copy, t } from '../i18n'
import type { Locale } from '../types'

interface SiteHeaderProps {
  locale: Locale
  locales: Locale[]
  onSetLocale: (locale: Locale) => void
  snowEnabled: boolean
  onToggleSnow: () => void
}

const ISSUE_URL =
  'https://github.com/1chooo/grok-4.8/issues/new?template=new-promise.yml'
const DATA_URL =
  'https://github.com/1chooo/grok-4.8/edit/main/data/promises.json'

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
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="font-display text-sm tracking-[0.14em] text-white sm:text-base">
          {copy.brand}
        </a>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center" role="group" aria-label="Language">
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                className="sx-btn sx-btn-ghost inline-flex px-2.5 py-1.5 text-[0.65rem]"
                data-active={locale === code}
                onClick={() => onSetLocale(code)}
              >
                {LOCALE_LABEL[code]}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="sx-btn sx-btn-ghost inline-flex px-2.5 py-1.5 text-[0.65rem]"
            data-active={snowEnabled}
            onClick={onToggleSnow}
            aria-pressed={snowEnabled}
            title={t('snowOn', locale)}
          >
            {t('snowOn', locale)}
          </button>
          <a
            href={ISSUE_URL}
            target="_blank"
            rel="noreferrer"
            className="sx-btn hidden px-3 py-1.5 text-[0.7rem] sm:inline-flex"
          >
            {t('submitReceipt', locale)}
          </a>
          <a
            href={DATA_URL}
            target="_blank"
            rel="noreferrer"
            className="sx-btn sx-btn-ghost hidden px-3 py-1.5 text-[0.7rem] md:inline-flex"
          >
            {t('editData', locale)}
          </a>
        </div>
      </div>
    </header>
  )
}
