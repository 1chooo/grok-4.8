import { copy } from '../i18n'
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
          <div>
            <p className="font-display text-lg font-semibold text-white">
              {locale === 'zh' ? '一起補收據' : 'HELP KEEP THE RECEIPTS'}
            </p>
            <p className="mt-1 text-sm text-[var(--color-mute)]">
              {locale === 'zh'
                ? '發現新的餅？開 Issue，或直接在 GitHub 編輯資料檔。'
                : 'Found a new promise? Open an issue, or edit the data file on GitHub.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={ISSUE_URL}
              target="_blank"
              rel="noreferrer"
              className="sx-btn inline-flex text-[0.75rem]"
            >
              {copy.submitReceipt[locale]}
            </a>
            <a
              href={DATA_URL}
              target="_blank"
              rel="noreferrer"
              className="sx-btn sx-btn-ghost inline-flex text-[0.75rem]"
            >
              {copy.editData[locale]}
            </a>
          </div>
        </div>

        <div className="mt-8 space-y-3 text-sm leading-relaxed text-[var(--color-mute)]">
          <p>{copy.footerDisclaimer[locale]}</p>
          <p>
            {copy.footerRepo[locale]}:{' '}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-cyan)] hover:underline"
            >
              {REPO_URL}
            </a>
          </p>
          <p className="font-mono text-[0.65rem] tracking-[0.08em] uppercase">
            UNOFFICIAL · PARODY · MEME ARCHIVE · NOT AFFILIATED
          </p>
        </div>
      </div>
    </footer>
  )
}
