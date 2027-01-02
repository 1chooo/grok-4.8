import { GrokMark } from './XIcons'

type AvatarKind = 'mono' | 'grok' | 'bot' | 'xai'

interface AvatarSpec {
  kind: AvatarKind
  bg: string
  fg: string
  ring: string
  mono: string
}

const AVATARS: Record<string, AvatarSpec> = {
  elonmusk: {
    kind: 'mono',
    bg: '#16181c',
    fg: '#f7f9f9',
    ring: 'rgba(247, 249, 249, 0.22)',
    mono: 'E',
  },
  birdabo: {
    kind: 'mono',
    bg: '#0f1c24',
    fg: '#7dd3fc',
    ring: 'rgba(125, 211, 252, 0.38)',
    mono: 'S',
  },
  poteto: {
    kind: 'mono',
    bg: '#1c1610',
    fg: '#f5d0a6',
    ring: 'rgba(245, 208, 166, 0.34)',
    mono: 'P',
  },
  bot: {
    kind: 'bot',
    bg: '#050505',
    fg: '#fcfcfc',
    ring: 'rgba(232, 185, 35, 0.42)',
    mono: 'B',
  },
  grok: {
    kind: 'grok',
    bg: '#050505',
    fg: '#fcfcfc',
    ring: 'rgba(232, 185, 35, 0.42)',
    mono: 'G',
  },
  mattyp: {
    kind: 'mono',
    bg: '#141820',
    fg: '#c4b5fd',
    ring: 'rgba(196, 181, 253, 0.36)',
    mono: 'MP',
  },
  xai: {
    kind: 'xai',
    bg: '#050505',
    fg: '#f7f9f9',
    ring: 'rgba(232, 185, 35, 0.42)',
    mono: 'xAI',
  },
  SpaceXSI: {
    kind: 'xai',
    bg: '#050505',
    fg: '#f7f9f9',
    ring: 'rgba(232, 185, 35, 0.42)',
    mono: 'SI',
  },
  leerob: {
    kind: 'mono',
    bg: '#101418',
    fg: '#93c5fd',
    ring: 'rgba(147, 197, 253, 0.36)',
    mono: 'LR',
  },
  ArtificialAnlys: {
    kind: 'mono',
    bg: '#141210',
    fg: '#fcd34d',
    ring: 'rgba(252, 211, 77, 0.34)',
    mono: 'AA',
  },
  rauchg: {
    kind: 'mono',
    bg: '#101614',
    fg: '#6ee7b7',
    ring: 'rgba(110, 231, 183, 0.34)',
    mono: 'GR',
  },
  VineethSendil: {
    kind: 'mono',
    bg: '#16141c',
    fg: '#c4b5fd',
    ring: 'rgba(196, 181, 253, 0.36)',
    mono: 'VS',
  },
}

const FALLBACK: AvatarSpec = {
  kind: 'mono',
  bg: '#16181c',
  fg: '#e7e9ea',
  ring: 'rgba(255, 255, 255, 0.18)',
  mono: 'X',
}

export function XAvatar({
  handle,
  name,
}: {
  handle: string
  name: string
}) {
  const spec = AVATARS[handle] ?? {
    ...FALLBACK,
    mono: (name.trim()[0] || handle[0] || 'X').toUpperCase(),
  }

  return (
    <span
      className="x-avatar"
      data-kind={spec.kind}
      style={{
        background: spec.bg,
        color: spec.fg,
        boxShadow: `inset 0 0 0 1px ${spec.ring}`,
      }}
      aria-hidden
    >
      {spec.kind === 'grok' || spec.kind === 'bot' ? (
        <GrokMark className="x-avatar-mark" />
      ) : spec.kind === 'xai' ? (
        <span className="x-avatar-xai">xAI</span>
      ) : (
        <span className="x-avatar-mono" data-wide={spec.mono.length > 1}>
          {spec.mono}
        </span>
      )}
    </span>
  )
}
