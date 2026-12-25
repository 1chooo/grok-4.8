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
    <footer className="py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="panel flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="text-lg font-semibold tracking-tight text-[var(--color-ink)]">
            {t('contribute', locale)}
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={ISSUE_URL}
              target="_blank"
              rel="noreferrer"
              className="sx-btn inline-flex text-sm"
            >
              {t('submitReceipt', locale)}
            </a>
            <a
              href={DATA_URL}
              target="_blank"
              rel="noreferrer"
              className="sx-btn sx-btn-ghost inline-flex text-sm"
            >
              {t('editData', locale)}
            </a>
          </div>
        </div>

        <div className="mt-8 space-y-2 text-sm leading-relaxed text-[var(--color-mute)]">
          <p>{t('footerDisclaimer', locale)}</p>
          <p>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-mute)] hover:text-[var(--color-ink)]"
            >
              {REPO_URL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
