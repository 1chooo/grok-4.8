import { t } from '../i18n'
import type { Locale } from '../types'

interface FooterProps {
  locale: Locale
}

const ISSUE_URL =
  'https://github.com/1chooo/grok-4.8/issues/new?template=new-promise.yml'
const DATA_URL =
  'https://github.com/1chooo/grok-4.8/edit/main/data/promises.json'
const REPO_URL = 'https://github.com/1chooo/grok-4.8'

export function Footer({ locale }: FooterProps) {
  return (
    <footer className="pt-10 pb-8 sm:pt-12">
      <div className="page-shell">
        <div className="panel flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <p className="text-lg font-semibold tracking-tight text-[var(--color-ink)]">
            {t('contribute', locale)}
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={ISSUE_URL}
              target="_blank"
              rel="noreferrer"
              className="sx-btn inline-flex min-h-11 text-sm"
            >
              {t('submitReceipt', locale)}
            </a>
            <a
              href={DATA_URL}
              target="_blank"
              rel="noreferrer"
              className="sx-btn sx-btn-ghost inline-flex min-h-11 text-sm"
            >
              {t('editData', locale)}
            </a>
          </div>
        </div>

        <div className="mt-6 space-y-2 text-sm leading-relaxed text-[var(--color-mute)]">
          <p>{t('footerDisclaimer', locale)}</p>
          <p>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center text-[var(--color-mute)] hover:text-[var(--color-ink)]"
            >
              {REPO_URL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
