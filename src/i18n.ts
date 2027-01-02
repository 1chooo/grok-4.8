import type { Locale } from './types'

type Tri = { readonly en: string; readonly 'zh-TW': string; readonly 'zh-CN': string }

export const copy = {
  brand: 'Grok 4.8',
  scrubbed: {
    en: 'Scrubbed',
    'zh-TW': '跳票',
    'zh-CN': '跳票',
  },
  landedStatus: {
    en: 'Landed as Grok 5',
    'zh-TW': '以 Grok 5 落地',
    'zh-CN': '以 Grok 5 落地',
  },
  landedHeadline: {
    en: 'Grok 4.8 never launched. It landed as Grok 5.',
    'zh-TW': 'Grok 4.8 從未發佈。它以 Grok 5 落地。',
    'zh-CN': 'Grok 4.8 从未发布。它以 Grok 5 落地。',
  },
  landedSubline: {
    en: 'Limited beta, expanding from 1k to 10k users. The Grok 4.8 name never shipped.',
    'zh-TW': '有限 beta，正從 1k 擴到 10k 用戶。Grok 4.8 這個名字從未出貨。',
    'zh-CN': '有限 beta，正从 1k 扩到 10k 用户。Grok 4.8 这个名字从未出货。',
  },
  holdCta: {
    en: 'Hold for launch 🫓',
    'zh-TW': '我也在等 🫓',
    'zh-CN': '我也在等 🫓',
  },
  holdCtaLanded: {
    en: 'Logged the wait 🫓',
    'zh-TW': '記下這段等待 🫓',
    'zh-CN': '记下这段等待 🫓',
  },
  holdsLogged: {
    en: 'Holds',
    'zh-TW': 'Hold',
    'zh-CN': 'Hold',
  },
  snowOn: {
    en: 'Snow',
    'zh-TW': '降雪',
    'zh-CN': '降雪',
  },
  snowOff: {
    en: 'Snow',
    'zh-TW': '降雪',
    'zh-CN': '降雪',
  },
  specDrift: {
    en: 'Spec drift',
    'zh-TW': '規格漂移',
    'zh-CN': '规格漂移',
  },
  scoreboard: {
    en: 'Accountability',
    'zh-TW': '問責矩陣',
    'zh-CN': '问责矩阵',
  },
  promises: {
    en: 'Promises',
    'zh-TW': '承諾',
    'zh-CN': '承诺',
  },
  scrubs: {
    en: 'Scrubs',
    'zh-TW': '跳票',
    'zh-CN': '跳票',
  },
  pivots: {
    en: 'Pivots',
    'zh-TW': '轉向',
    'zh-CN': '转向',
  },
  official: {
    en: 'Official',
    'zh-TW': '官方',
    'zh-CN': '官方',
  },
  community: {
    en: 'Community',
    'zh-TW': '社群',
    'zh-CN': '社群',
  },
  anomalies: {
    en: 'Mission anomalies',
    'zh-TW': '打臉對照',
    'zh-CN': '打脸对照',
  },
  missionLog: {
    en: 'Mission log',
    'zh-TW': '任務日誌',
    'zh-CN': '任务日志',
  },
  overview: {
    en: 'Overview',
    'zh-TW': '總覽',
    'zh-CN': '总览',
  },
  historyTab: {
    en: 'History',
    'zh-TW': '歷代',
    'zh-CN': '历代',
  },
  logTab: {
    en: 'Log',
    'zh-TW': '日誌',
    'zh-CN': '日志',
  },
  trackRecord: {
    en: 'Forecast vs. actual',
    'zh-TW': '歷代預告 vs. 實際發佈',
    'zh-CN': '历代预告 vs. 实际发布',
  },
  trackModel: {
    en: 'Model',
    'zh-TW': '模型',
    'zh-CN': '模型',
  },
  trackPreview: {
    en: 'Promised',
    'zh-TW': 'X 承諾',
    'zh-CN': 'X 承诺',
  },
  trackExpected: {
    en: 'Expected',
    'zh-TW': '預計發佈',
    'zh-CN': '预计发布',
  },
  trackActual: {
    en: 'Actual',
    'zh-TW': '實際發佈',
    'zh-CN': '实际发布',
  },
  trackNote: {
    en: 'UTC / US Eastern. Official releases from',
    'zh-TW': '日期採 UTC／美東。官方發佈紀錄：',
    'zh-CN': '日期采 UTC／美东。官方发布记录：',
  },
  trackNoteJoin: {
    en: '; promises from',
    'zh-TW': '；承諾來自',
    'zh-CN': '；承诺来自',
  },
  trackNoteRelease: {
    en: 'xAI release notes',
    'zh-TW': 'xAI 發佈紀錄',
    'zh-CN': 'xAI 发布记录',
  },
  delayBenchmark: {
    en: 'Grok Delay Benchmark',
    'zh-TW': 'Grok 延遲基準',
    'zh-CN': 'Grok 延迟基准',
  },
  delayBenchmarkSub: {
    en: 'Days after Elon’s first announced window until the actual release. Higher is later.',
    'zh-TW': '從 Elon 首次宣佈的發佈窗口，到實際發佈經過的天數。越高代表越晚。',
    'zh-CN': '从 Elon 首次宣布的发布窗口，到实际发布经过的天数。越高代表越晚。',
  },
  delayDaysAxis: {
    en: 'Days late',
    'zh-TW': '延遲天數',
    'zh-CN': '延迟天数',
  },
  delayStillCounting: {
    en: 'still counting',
    'zh-TW': '仍在累計',
    'zh-CN': '仍在累计',
  },
  delayFinal: {
    en: 'final',
    'zh-TW': '定案',
    'zh-CN': '定案',
  },
  delayNotOut: {
    en: 'still not out',
    'zh-TW': '尚未發佈',
    'zh-CN': '尚未发布',
  },
  delayExport: {
    en: 'Export PNG',
    'zh-TW': '匯出 PNG',
    'zh-CN': '导出 PNG',
  },
  delayExporting: {
    en: 'Exporting…',
    'zh-TW': '匯出中…',
    'zh-CN': '导出中…',
  },
  delayExportHint: {
    en: 'Download share card',
    'zh-TW': '下載分享圖卡',
    'zh-CN': '下载分享图卡',
  },
  delayExportError: {
    en: 'Could not export the share card. Try again.',
    'zh-TW': '無法匯出分享圖卡，請再試一次。',
    'zh-CN': '无法导出分享图卡，请再试一次。',
  },
  all: {
    en: 'All',
    'zh-TW': '全部',
    'zh-CN': '全部',
  },
  perks: {
    en: 'Perks',
    'zh-TW': '安撫',
    'zh-CN': '安抚',
  },
  stampLabels: {
    scrubbed: {
      en: 'Scrubbed',
      'zh-TW': '跳票',
      'zh-CN': '跳票',
    },
    new_promise: {
      en: 'New target',
      'zh-TW': '新餅',
      'zh-CN': '新饼',
    },
    flipflop: {
      en: 'Flip-flop',
      'zh-TW': '打臉',
      'zh-CN': '打脸',
    },
    perk: {
      en: 'Perk',
      'zh-TW': '安撫',
      'zh-CN': '安抚',
    },
    landed: {
      en: 'Landed',
      'zh-TW': '落地',
      'zh-CN': '落地',
    },
  },
  viewReceipt: {
    en: 'View on X ↗',
    'zh-TW': '查看原推 ↗',
    'zh-CN': '查看原帖 ↗',
  },
  viewPostOnX: {
    en: 'View post on X ↗',
    'zh-TW': '在 X 查看原推 ↗',
    'zh-CN': '在 X 查看原帖 ↗',
  },
  viewSource: {
    en: 'View source ↗',
    'zh-TW': '查看來源 ↗',
    'zh-CN': '查看来源 ↗',
  },
  openSource: {
    en: 'Open source',
    'zh-TW': '開啟來源',
    'zh-CN': '打开来源',
  },
  openPostOnX: {
    en: 'Open post on X',
    'zh-TW': '在 X 開啟原推',
    'zh-CN': '在 X 打开原帖',
  },
  verifiedAccount: {
    en: 'Verified account',
    'zh-TW': '已驗證帳號',
    'zh-CN': '已验证账号',
  },
  officialAccount: {
    en: 'Official account',
    'zh-TW': '官方帳號',
    'zh-CN': '官方账号',
  },
  trackerNote: {
    en: 'Tracker note',
    'zh-TW': '追蹤備註',
    'zh-CN': '追踪备注',
  },
  hideNote: {
    en: 'Hide note',
    'zh-TW': '收合備註',
    'zh-CN': '收起备注',
  },
  submitReceipt: {
    en: 'Submit receipt',
    'zh-TW': '回報新的餅',
    'zh-CN': '回报新的饼',
  },
  editData: {
    en: 'Edit data',
    'zh-TW': '編輯資料',
    'zh-CN': '编辑数据',
  },
  noEvents: {
    en: 'No events match these filters.',
    'zh-TW': '此篩選下無事件。',
    'zh-CN': '此筛选下无事件。',
  },
  showAll: {
    en: 'Show all',
    'zh-TW': '顯示全部',
    'zh-CN': '显示全部',
  },
  showLess: {
    en: 'Show less',
    'zh-TW': '收合',
    'zh-CN': '收起',
  },
  footerDisclaimer: {
    en: 'Unofficial parody tracker. Not affiliated with SpaceX, SpaceXSI, or xAI.',
    'zh-TW': '非官方迷因追蹤站，與 SpaceX、SpaceXSI、xAI 無關。',
    'zh-CN': '非官方迷因追踪站，与 SpaceX、SpaceXSI、xAI 无关。',
  },
  contribute: {
    en: 'Keep the receipts',
    'zh-TW': '一起補收據',
    'zh-CN': '一起补收据',
  },
  potetoBadge: {
    en: '0 scrubs // Innocent',
    'zh-TW': '0 SCRUBS // 無辜被催單',
    'zh-CN': '0 SCRUBS // 无辜被催单',
  },
} as const

export function t(
  key: Exclude<keyof typeof copy, 'stampLabels' | 'brand'>,
  locale: Locale,
): string {
  const value = copy[key] as Tri
  return value[locale]
}

export function hypeHeadline(days: number, locale: Locale): string {
  if (locale === 'zh-TW') return `已經吹牛 ${days} 天了`
  if (locale === 'zh-CN') return `已经吹牛 ${days} 天了`
  return `${days} days of Grok 4.8 hype.`
}

export function delayPromisedLabel(
  locale: Locale,
  windowStart: string,
  windowEnd: string,
  byDeadline: boolean,
): string {
  const range = formatDelayRange(windowStart, windowEnd, locale)
  const end = formatDelayDay(windowEnd, locale)
  if (byDeadline) {
    if (locale === 'zh-TW') return `承諾 ${end} 前`
    if (locale === 'zh-CN') return `承诺 ${end} 前`
    return `promised by ${end}`
  }
  if (locale === 'zh-TW') return `承諾 ${range}`
  if (locale === 'zh-CN') return `承诺 ${range}`
  return `promised ${range}`
}

export function delayOutcomeLabel(
  locale: Locale,
  releasedOn: string | null,
  shippedAsGrok5 = false,
): string {
  if (!releasedOn) return t('delayNotOut', locale)
  const day = formatDelayDay(releasedOn, locale)
  if (shippedAsGrok5) {
    if (locale === 'zh-TW') return `${day} 以 Grok 5 落地`
    if (locale === 'zh-CN') return `${day} 以 Grok 5 落地`
    return `landed as Grok 5 · ${day}`
  }
  if (locale === 'zh-TW') return `${day} 發佈`
  if (locale === 'zh-CN') return `${day} 发布`
  return `shipped ${day}`
}

export function delayFootnote(locale: Locale, asOf: string, stillCounting: boolean): string {
  if (stillCounting) {
    if (locale === 'zh-TW') {
      return `截止日 = Elon 首次宣佈窗口的最後一天。斜線 = 仍在累計，截至 ${asOf}。僅採用已核實的 xAI 發佈日與 @elonmusk 承諾。`
    }
    if (locale === 'zh-CN') {
      return `截止日 = Elon 首次宣布窗口的最后一天。斜线 = 仍在累计，截至 ${asOf}。仅采用已核实的 xAI 发布日与 @elonmusk 承诺。`
    }
    return `Deadline = last day of Elon’s first announced window. Striped cap = still counting, as of ${asOf}. Verified xAI release dates and @elonmusk promises only.`
  }
  if (locale === 'zh-TW') {
    return `截止日 = Elon 首次宣佈窗口的最後一天。Grok 4.8 從未以該名稱發佈；延遲在 2026.12.31 以 Grok 5 落地時定格為 46 天。僅採用已核實的官方發佈日與 @elonmusk 承諾。`
  }
  if (locale === 'zh-CN') {
    return `截止日 = Elon 首次宣布窗口的最后一天。Grok 4.8 从未以该名称发布；延迟在 2026.12.31 以 Grok 5 落地时定格为 46 天。仅采用已核实的官方发布日与 @elonmusk 承诺。`
  }
  return `Deadline = last day of Elon’s first announced window. Grok 4.8 never shipped under that name; the delay froze at 46 days when the model landed as Grok 5 on Dec 31. Verified official release dates and @elonmusk promises only.`
}

function formatDelayDay(isoDate: string, locale: Locale): string {
  const date = new Date(`${isoDate}T12:00:00-05:00`)
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : locale, {
    timeZone: 'America/New_York',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

function formatDelayRange(start: string, end: string, locale: Locale): string {
  if (start === end) return formatDelayDay(end, locale)
  const startDay = formatDelayDay(start, locale)
  const endDay = formatDelayDay(end, locale)
  if (locale === 'en' && start.slice(0, 7) === end.slice(0, 7)) {
    const month = startDay.replace(/\s+\d+$/, '')
    const startNum = start.slice(8).replace(/^0/, '')
    const endNum = end.slice(8).replace(/^0/, '')
    return `${month} ${startNum}–${endNum}`
  }
  if (locale !== 'en' && start.slice(0, 7) === end.slice(0, 7)) {
    const endNum = end.slice(8).replace(/^0/, '')
    return `${startDay}–${endNum}日`
  }
  return `${startDay}–${endDay}`
}

export function showAllLabel(count: number, locale: Locale): string {
  if (locale === 'zh-TW') return `顯示全部 ${count} 則收據`
  if (locale === 'zh-CN') return `显示全部 ${count} 条收据`
  return `Show all ${count} receipts`
}

export function replyingToLabel(handle: string, locale: Locale): string {
  if (locale === 'zh-TW') return `回覆 @${handle}`
  if (locale === 'zh-CN') return `回复 @${handle}`
  return `Replying to @${handle}`
}

export function repostedLabel(handle: string, locale: Locale): string {
  if (locale === 'zh-TW') return `轉推 @${handle}`
  if (locale === 'zh-CN') return `转推 @${handle}`
  return `Reposted @${handle}`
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

export const landedToasts = [
  'HOLD LOGGED — NAMEPLATE NEVER FLEW',
  'TELEMETRY ACK — LANDED AS GROK 5',
  'PAD HOLD CONFIRMED — 4.8 STAYED IN THE HANGAR',
  'REQUEST QUEUED — BETA, NOT THE NAME',
  'HOLD ACCEPTED — 1.8T LOOPED, NEW CALLSIGN',
  'MISSION CLOCK FROZEN — 46 DAYS LATE',
  'FLATBREAD SECURED — FAIRING SAID GROK 5',
  'GO/NO-GO: GO — WRONG NAME ON THE DOOR',
] as const
