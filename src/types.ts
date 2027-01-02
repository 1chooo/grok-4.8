export type Locale = 'en' | 'zh-TW' | 'zh-CN'

export type EventStamp = 'scrubbed' | 'new_promise' | 'flipflop' | 'perk' | 'landed'
export type EventType = 'promise' | 'tease' | 'admission' | 'walkback' | 'perk' | 'release'
export type Outcome = 'pending' | 'missed' | 'kept' | 'superseded' | 'n/a'
export type TrackerStatus = 'not_released' | 'landed_as_grok_5'

export type PersonFilter = 'all' | 'elon' | 'sui' | 'poteto' | 'grok' | 'perks'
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
  note_zh_cn: string
}

export interface Person {
  id: string
  handle: string
  name: string
  display_zh: string
  display_zh_cn: string
  role_en: string
  role_zh: string
  role_zh_cn: string
  bio_en: string
  bio_zh: string
  bio_zh_cn: string
  official: boolean
  scoreboard: PersonScoreboard
}

export interface SpecDrift {
  id: string
  date: string
  label_en: string
  label_zh: string
  label_zh_cn: string
  detail_en: string
  detail_zh: string
  detail_zh_cn: string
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
  note_zh_cn: string
  in_reply_to?: string | null
  quoted_id?: string | null
  repost_of?: string | null
}

export interface Anomaly {
  id: string
  title_en: string
  title_zh: string
  title_zh_cn: string
  person: string
  events: string[]
}

export interface LatestPromise {
  window_text_en: string
  window_text_zh: string
  window_text_zh_cn: string
  event_id: string
  promised_at: string
}

export interface PromisesData {
  status: TrackerStatus | string
  named_at: string
  released_at: string | null
  shipped_as?: string | null
  latest_promise: LatestPromise
  spec_drift: SpecDrift[]
  people: Person[]
  anomalies: Anomaly[]
  events: PromiseEvent[]
}

export type TrackRecordStatus = 'late' | 'waiting' | 'pivoted' | 'landed'

export interface TrackRecordRow {
  id: string
  model: string
  preview_en: string
  preview_zh: string
  preview_zh_cn: string
  preview_url: string
  expected_en: string
  expected_zh: string
  expected_zh_cn: string
  actual_en: string
  actual_zh: string
  actual_zh_cn: string
  actual_url: string
  delta: string | null
  status: TrackRecordStatus
  window_start: string
  window_end: string
  released_on: string | null
  benchmark: boolean
  count_from_deadline?: boolean
}

export interface TrackRecordData {
  as_of: string
  release_notes_url: string
  promise_source_handle: string
  promise_source_url: string
  rows: TrackRecordRow[]
}
