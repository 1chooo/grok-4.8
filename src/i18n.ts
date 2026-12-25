import type { Locale } from './types'

export const copy = {
  brand: 'MISSION // GROK 4.8',
  launchStatus: {
    zh: '發射狀態',
    en: 'LAUNCH STATUS',
  },
  scrubbed: {
    zh: '跳票 SCRUBBED',
    en: 'SCRUBBED',
  },
  missionElapsed: {
    zh: '任務流逝時間',
    en: 'MISSION ELAPSED',
  },
  sinceNamed: {
    zh: '自首次命名起算',
    en: 'SINCE FIRST NAMED',
  },
  currentWindow: {
    zh: '目前承諾窗口',
    en: 'CURRENT PROMISE WINDOW',
  },
  holdCta: {
    zh: 'HOLD FOR LAUNCH / 我也在等 🫓',
    en: 'HOLD FOR LAUNCH / STILL WAITING 🫓',
  },
  holdsLogged: {
    zh: '本地 HOLD 次數',
    en: 'LOCAL HOLDS LOGGED',
  },
  specDrift: {
    zh: '規格漂移 / GOALPOST TELEMETRY',
    en: 'SPEC DRIFT / GOALPOST TELEMETRY',
  },
  specDriftSub: {
    zh: 'Grok 4.8 規格一路突變的水平遙測。',
    en: 'Horizontal telemetry of how Grok 4.8 kept mutating.',
  },
  scoreboard: {
    zh: '問責矩陣 / ACCOUNTABILITY',
    en: 'ACCOUNTABILITY MATRIX',
  },
  scoreboardSub: {
    zh: '誰畫餅、誰跳票、誰無辜被催。',
    en: 'Who promised, who scrubbed, who got pinged for free.',
  },
  promises: { zh: '承諾', en: 'PROMISES' },
  scrubs: { zh: '跳票', en: 'SCRUBS' },
  pivots: { zh: '轉向', en: 'PIVOTS' },
  official: { zh: '官方', en: 'OFFICIAL' },
  community: { zh: '社群造勢', en: 'COMMUNITY HYPE' },
  anomalies: {
    zh: '打臉對照 / MISSION ANOMALIES',
    en: 'RECEIPT SHOWDOWN / MISSION ANOMALIES',
  },
  anomaliesSub: {
    zh: '最狠的並排收據。',
    en: 'The side-by-side receipts that hit hardest.',
  },
  missionLog: {
    zh: '完整任務日誌 / MISSION LOG',
    en: 'FULL CHRONOLOGICAL MISSION LOG',
  },
  missionLogSub: {
    zh: '每一則已驗證事件，附原推收據。',
    en: 'Every verified event with the original X receipt.',
  },
  filterPerson: { zh: '人物', en: 'PERSON' },
  filterType: { zh: '類型', en: 'TYPE' },
  all: { zh: '全部', en: 'ALL' },
  perks: { zh: '安撫', en: 'PERKS' },
  stampLabels: {
    scrubbed: { zh: '跳票 SCRUBBED', en: 'SCRUBBED' },
    new_promise: { zh: '新餅 NEW TARGET', en: 'NEW TARGET' },
    flipflop: { zh: '打臉 FLIP-FLOP', en: 'FLIP-FLOP' },
    perk: { zh: '安撫 PERK', en: 'PERK' },
  },
  viewReceipt: {
    zh: 'VIEW RECEIPT ON X ↗',
    en: 'VIEW RECEIPT ON X ↗',
  },
  submitReceipt: {
    zh: 'SUBMIT NEW RECEIPT / 回報新的餅',
    en: 'SUBMIT NEW RECEIPT / REPORT A PROMISE',
  },
  editData: {
    zh: 'EDIT DATA ON GITHUB',
    en: 'EDIT DATA ON GITHUB',
  },
  noEvents: {
    zh: '此濾鏡下無事件。',
    en: 'No events match these filters.',
  },
  footerDisclaimer: {
    zh: '非官方迷因／惡搞追蹤站，與 SpaceX、SpaceXSI、xAI 無關。資料來自公開 X 貼文，僅供娛樂與問責存檔。',
    en: 'Unofficial parody / meme tracker. Not affiliated with SpaceX, SpaceXSI, or xAI. Data from public X posts for entertainment and accountability archival.',
  },
  footerRepo: {
    zh: '原始碼與資料',
    en: 'Source & data',
  },
  et: {
    zh: '美東時間 ET',
    en: 'ET',
  },
  communityNote: {
    zh: '非官方員工',
    en: 'NOT AN EMPLOYEE',
  },
  potetoBadge: {
    zh: '0 SCRUBS // 無辜被催單',
    en: '0 SCRUBS // INNOCENT',
  },
  namedDate: {
    zh: '2026-09-13 · 21:24 ET',
    en: '2026-09-13 · 21:24 ET',
  },
} as const

type Localized = { readonly zh: string; readonly en: string }

export function t(key: keyof typeof copy, locale: Locale): string {
  const value = copy[key]
  if (typeof value === 'string') return value
  return (value as Localized)[locale]
}

export const holdToasts = {
  zh: [
    'HOLD LOGGED — LAUNCH SCRUBBED AGAIN',
    'TELEMETRY ACK — STILL NO FAIRING',
    'PAD HOLD CONFIRMED — T-MINUS UNKNOWN',
    'REQUEST QUEUED — RANGE SAFETY SAYS NO',
    'HOLD ACCEPTED — BETA AFTER CHRISTMAS™',
    'MISSION CLOCK TICKING — MODEL NOT',
    'FLATBREAD SECURED — LAUNCH VEHICLE MISSING',
    'GO/NO-GO: NO-GO — TRY AGAIN NEVER',
  ],
  en: [
    'HOLD LOGGED — LAUNCH SCRUBBED AGAIN',
    'TELEMETRY ACK — STILL NO FAIRING',
    'PAD HOLD CONFIRMED — T-MINUS UNKNOWN',
    'REQUEST QUEUED — RANGE SAFETY SAYS NO',
    'HOLD ACCEPTED — BETA AFTER CHRISTMAS™',
    'MISSION CLOCK TICKING — MODEL NOT',
    'FLATBREAD SECURED — LAUNCH VEHICLE MISSING',
    'GO/NO-GO: NO-GO — TRY AGAIN NEVER',
  ],
}
