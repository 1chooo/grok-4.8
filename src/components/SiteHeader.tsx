import { copy } from '../i18n'
import type { Locale } from '../types'

interface SiteHeaderProps {
  locale: Locale
  onToggleLocale: () => void
}

const ISSUE_URL =
  'https://github.com/1chooo/grok-4.8/issues/new?template=new-promise.yml'
const DATA_URL =
  'https://github.com/1chooo/grok-4.8/edit/main/data/promises.json'

export function SiteHeader({ locale, onToggleLocale }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="font-display text-sm tracking-[0.14em] text-white sm:text-base">
          {copy.brand}
        </a>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="sx-btn sx-btn-ghost inline-flex px-3 py-2 text-[0.7rem]"
            onClick={onToggleLocale}
            aria-label="Toggle language"
          >
            {locale === 'zh' ? 'EN' : '繁中'}
          </button>
          <a
            href={ISSUE_URL}
            target="_blank"
            rel="noreferrer"
            className="sx-btn hidden px-3 py-2 text-[0.7rem] sm:inline-flex"
          >
            {locale === 'zh' ? '回報新的餅' : 'SUBMIT RECEIPT'}
          </a>
          <a
            href={DATA_URL}
            target="_blank"
            rel="noreferrer"
            className="sx-btn sx-btn-ghost hidden px-3 py-2 text-[0.7rem] md:inline-flex"
          >
            EDIT DATA
          </a>
        </div>
      </div>
    </header>
  )
}
