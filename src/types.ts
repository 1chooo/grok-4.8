export type Locale = 'zh' | 'en'

export type EventStamp = 'scrubbed' | 'new_promise' | 'flipflop' | 'perk'
export type EventType = 'promise' | 'tease' | 'admission' | 'walkback' | 'perk'
export type Outcome = 'pending' | 'missed' | 'kept' | 'superseded' | 'n/a'

export type PersonFilter = 'all' | 'elon' | 'sui' | 'poteto' | 'perks'
export type StampFilter = 'all' | EventStamp

export interface PromisedWindow {
  start: string
  end: string
  text: string
}

export interface PersonScoreboard {
  promises: number
  scrubs: number
  pivots: number
  note_en: string
  note_zh: string
}

export interface Person {
  id: string
  handle: string
  name: string
  display_zh: string
  role_en: string
  role_zh: string
  bio_en: string
  bio_zh: string
  official: boolean
  scoreboard: PersonScoreboard
}

export interface SpecDrift {
  id: string
  date: string
  label_en: string
  label_zh: string
  detail_en: string
  detail_zh: string
}

export interface PromiseEvent {
  id: string
  person: string
  url: string
  posted_at: string
  quote: string
  type: EventType
  stamp: EventStamp
  promised_window: PromisedWindow | null
  outcome: Outcome
  superseded_by: string | null
  note_en: string
  note_zh: string
}

export interface Anomaly {
  id: string
  title_en: string
  title_zh: string
  person: string
  events: string[]
}

export interface LatestPromise {
  window_text_en: string
  window_text_zh: string
  event_id: string
  promised_at: string
}

export interface PromisesData {
  status: string
  named_at: string
  released_at: string | null
  latest_promise: LatestPromise
  spec_drift: SpecDrift[]
  people: Person[]
  anomalies: Anomaly[]
  events: PromiseEvent[]
}
