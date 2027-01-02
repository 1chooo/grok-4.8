import type { ReactNode } from 'react'

const TOKEN = /(@[A-Za-z0-9_]+|Grok\s*4\.8|Grok\s*5)/gi

export function renderPostText(text: string): ReactNode[] {
  const parts = text.split(TOKEN)
  return parts.map((part, index) => {
    if (!part) return null
    if (/^@[A-Za-z0-9_]+$/.test(part)) {
      return (
        <span key={`${part}-${index}`} className="x-mention">
          {part}
        </span>
      )
    }
    if (/^Grok\s*(?:4\.8|5)$/i.test(part)) {
      return (
        <span key={`${part}-${index}`} className="x-keyword">
          {part}
        </span>
      )
    }
    return <span key={`${part}-${index}`}>{part}</span>
  })
}
