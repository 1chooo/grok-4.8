import { replyingToLabel, repostedLabel, t } from '../i18n'
import { formatPostDate } from '../lib/format'
import { localize } from '../lib/localize'
import { renderPostText } from '../lib/postText'
import type { Locale, Person, PromiseEvent } from '../types'
import { Stamp } from './Stamp'
import { XAvatar } from './XAvatar'
import { XLogo, XVerifiedBadge } from './XIcons'

function badgeTone(handle: string): 'blue' | 'gold' {
  if (handle === 'grok' || handle === 'bot' || handle === 'xai' || handle === 'SpaceXSI') {
    return 'gold'
  }
  return 'blue'
}

interface XPostCardProps {
  event: PromiseEvent
  person: Person | undefined
  locale: Locale
  open: boolean
  eventsById: Map<string, PromiseEvent>
  peopleById: Map<string, Person>
  onToggle: () => void
}

function personName(person: Person | undefined, locale: Locale, fallback: string) {
  if (!person) return fallback
  return localize(locale, person.name, person.display_zh, person.display_zh_cn)
}

export function XPostCard({
  event,
  person,
  locale,
  open,
  eventsById,
  peopleById,
  onToggle,
}: XPostCardProps) {
  const handle = person?.handle ?? event.person
  const name = personName(person, locale, event.person)
  const tone = badgeTone(handle)
  const quoted = event.quoted_id ? eventsById.get(event.quoted_id) : undefined
  const quotedPerson = quoted ? peopleById.get(quoted.person) : undefined
  const reposted = event.repost_of ? eventsById.get(event.repost_of) : undefined
  const repostedPerson = reposted ? peopleById.get(reposted.person) : undefined
  const nested = quoted && quotedPerson
    ? { event: quoted, person: quotedPerson }
    : reposted && repostedPerson
      ? { event: reposted, person: repostedPerson }
      : null
  const replyHandle = event.in_reply_to?.replace(/^@/, '') ?? null
  const onX = /(?:^https?:\/\/)?(?:www\.)?x\.com\//i.test(event.url)

  return (
    <article className="log-card x-post" data-open={open}>
      {reposted && repostedPerson ? (
        <p className="x-post-context">
          {repostedLabel(repostedPerson.handle, locale)}
        </p>
      ) : null}

      <header className="x-post-head">
        <XAvatar handle={handle} name={name} />
        <div className="x-post-id">
          <div className="x-post-name-row">
            <span className="x-post-name">{name}</span>
            <XVerifiedBadge
              tone={tone}
              label={tone === 'gold' ? t('officialAccount', locale) : t('verifiedAccount', locale)}
            />
          </div>
          <p className="x-post-handle">
            @{handle}
            <span aria-hidden> · </span>
            <time dateTime={event.posted_at}>{formatPostDate(event.posted_at, locale)}</time>
          </p>
        </div>
        {onX ? (
          <a
            className="x-post-logo"
            href={event.url}
            target="_blank"
            rel="noreferrer"
            aria-label={t('openPostOnX', locale)}
            title={t('openPostOnX', locale)}
          >
            <XLogo />
          </a>
        ) : (
          <a
            className="x-post-logo"
            href={event.url}
            target="_blank"
            rel="noreferrer"
            aria-label={t('openSource', locale)}
            title={t('openSource', locale)}
          >
            ↗
          </a>
        )}
      </header>

      {replyHandle ? (
        <p className="x-post-context x-post-reply">{replyingToLabel(replyHandle, locale)}</p>
      ) : null}

      <button
        type="button"
        className="x-post-body"
        aria-expanded={open}
        onClick={onToggle}
      >
        <p className="x-post-text">{renderPostText(event.quote)}</p>
      </button>

      {nested ? (
        <a
          className="x-quote"
          href={nested.event.url}
          target="_blank"
          rel="noreferrer"
        >
          <span className="x-quote-meta">
            <span className="x-quote-name">
              {personName(nested.person, locale, nested.event.person)}
            </span>
            <XVerifiedBadge
              tone={badgeTone(nested.person.handle)}
              label={
                badgeTone(nested.person.handle) === 'gold'
                  ? t('officialAccount', locale)
                  : t('verifiedAccount', locale)
              }
            />
            <span className="x-quote-handle">
              @{nested.person.handle}
              <span aria-hidden> · </span>
              {formatPostDate(nested.event.posted_at, locale)}
            </span>
          </span>
          <span className="x-quote-text">{renderPostText(nested.event.quote)}</span>
        </a>
      ) : null}

      {open ? (
        <p className="x-post-note">
          {localize(locale, event.note_en, event.note_zh, event.note_zh_cn)}
        </p>
      ) : null}

      <footer className="x-post-foot">
        <Stamp stamp={event.stamp} locale={locale} />
        <button
          type="button"
          className="x-post-note-toggle"
          aria-expanded={open}
          onClick={onToggle}
        >
          {open ? t('hideNote', locale) : t('trackerNote', locale)}
        </button>
        <a
          className="x-post-link"
          href={event.url}
          target="_blank"
          rel="noreferrer"
        >
          {onX ? t('viewPostOnX', locale) : t('viewSource', locale)}
        </a>
      </footer>
    </article>
  )
}
