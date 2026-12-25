import type { Locale } from './types'

type Tri = { readonly en: string; readonly 'zh-TW': string; readonly 'zh-CN': string }

export const copy = {
  brand: 'MISSION // GROK 4.8',
  scrubbed: {
    en: 'SCRUBBED',
    'zh-TW': '跳票',
    'zh-CN': '跳票',
  },
  missionElapsed: {
    en: 'MISSION ELAPSED',
    'zh-TW': '任務流逝',
    'zh-CN': '任务流逝',
  },
  currentWindow: {
    en: 'CURRENT WINDOW',
    'zh-TW': '目前窗口',
    'zh-CN': '当前窗口',
  },
  holdCta: {
    en: 'HOLD FOR LAUNCH / STILL WAITING 🫓',
    'zh-TW': 'HOLD FOR LAUNCH / 我也在等 🫓',
    'zh-CN': 'HOLD FOR LAUNCH / 我也在等 🫓',
  },
  holdsLogged: {
    en: 'HOLDS',
    'zh-TW': 'HOLD',
    'zh-CN': 'HOLD',
  },
  snowOn: {
    en: 'SNOW',
    'zh-TW': '降雪',
    'zh-CN': '降雪',
  },
  snowOff: {
    en: 'SNOW',
    'zh-TW': '降雪',
    'zh-CN': '降雪',
  },
  specDrift: {
    en: 'SPEC DRIFT',
    'zh-TW': '規格漂移',
    'zh-CN': '规格漂移',
  },
  scoreboard: {
    en: 'ACCOUNTABILITY',
    'zh-TW': '問責矩陣',
    'zh-CN': '问责矩阵',
  },
  promises: {
    en: 'PROMISES',
    'zh-TW': '承諾',
    'zh-CN': '承诺',
  },
  scrubs: {
    en: 'SCRUBS',
    'zh-TW': '跳票',
    'zh-CN': '跳票',
  },
  pivots: {
    en: 'PIVOTS',
    'zh-TW': '轉向',
    'zh-CN': '转向',
  },
  official: {
    en: 'OFFICIAL',
    'zh-TW': '官方',
    'zh-CN': '官方',
  },
  community: {
    en: 'COMMUNITY',
    'zh-TW': '社群',
    'zh-CN': '社群',
  },
  anomalies: {
    en: 'MISSION ANOMALIES',
    'zh-TW': '打臉對照',
    'zh-CN': '打脸对照',
  },
  missionLog: {
    en: 'MISSION LOG',
    'zh-TW': '任務日誌',
    'zh-CN': '任务日志',
  },
  all: {
    en: 'ALL',
    'zh-TW': '全部',
    'zh-CN': '全部',
  },
  perks: {
    en: 'PERKS',
    'zh-TW': '安撫',
    'zh-CN': '安抚',
  },
  stampLabels: {
    scrubbed: {
      en: 'SCRUBBED',
      'zh-TW': '跳票',
      'zh-CN': '跳票',
    },
    new_promise: {
      en: 'NEW TARGET',
      'zh-TW': '新餅',
      'zh-CN': '新饼',
    },
    flipflop: {
      en: 'FLIP-FLOP',
      'zh-TW': '打臉',
      'zh-CN': '打脸',
    },
    perk: {
      en: 'PERK',
      'zh-TW': '安撫',
      'zh-CN': '安抚',
    },
  },
  viewReceipt: {
    en: 'VIEW ON X ↗',
    'zh-TW': '查看原推 ↗',
    'zh-CN': '查看原帖 ↗',
  },
  submitReceipt: {
    en: 'SUBMIT RECEIPT',
    'zh-TW': '回報新的餅',
    'zh-CN': '回报新的饼',
  },
  editData: {
    en: 'EDIT DATA',
    'zh-TW': '編輯資料',
    'zh-CN': '编辑数据',
  },
  noEvents: {
    en: 'No events match these filters.',
    'zh-TW': '此篩選下無事件。',
    'zh-CN': '此筛选下无事件。',
  },
  footerDisclaimer: {
    en: 'Unofficial parody tracker. Not affiliated with SpaceX, SpaceXSI, or xAI.',
    'zh-TW': '非官方迷因追蹤站，與 SpaceX、SpaceXSI、xAI 無關。',
    'zh-CN': '非官方迷因追踪站，与 SpaceX、SpaceXSI、xAI 无关。',
  },
  contribute: {
    en: 'KEEP THE RECEIPTS',
    'zh-TW': '一起補收據',
    'zh-CN': '一起补收据',
  },
  potetoBadge: {
    en: '0 SCRUBS // INNOCENT',
    'zh-TW': '0 SCRUBS // 無辜被催單',
    'zh-CN': '0 SCRUBS // 无辜被催单',
  },
  namedDate: '2026-09-13 · 21:24 ET',
} as const

export function t(
  key: Exclude<keyof typeof copy, 'stampLabels' | 'brand' | 'namedDate'>,
  locale: Locale,
): string {
  const value = copy[key] as Tri
  return value[locale]
}

export const holdToasts = [
  'HOLD LOGGED — LAUNCH SCRUBBED AGAIN',
  'TELEMETRY ACK — STILL NO FAIRING',
  'PAD HOLD CONFIRMED — T-MINUS UNKNOWN',
  'REQUEST QUEUED — RANGE SAFETY SAYS NO',
  'HOLD ACCEPTED — BETA AFTER CHRISTMAS™',
  'MISSION CLOCK TICKING — MODEL NOT',
  'FLATBREAD SECURED — LAUNCH VEHICLE MISSING',
  'GO/NO-GO: NO-GO — TRY AGAIN NEVER',
] as const
