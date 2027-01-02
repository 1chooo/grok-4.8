import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const outPath = path.join(root, 'public', 'og.png')

const namedAt = Date.parse('2026-09-13T21:24:00-04:00')
const landedAt = Date.parse('2026-12-31T15:43:42-05:00')
const days = Math.floor(Math.max(0, landedAt - namedAt) / 86400000)

const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=JetBrains+Mono:wght@500;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1200px;
      height: 630px;
      background:
        radial-gradient(ellipse at top, rgba(255,59,48,0.18), transparent 55%),
        linear-gradient(180deg, #050505, #000);
      color: #fff;
      font-family: 'Barlow Condensed', sans-serif;
      overflow: hidden;
      position: relative;
    }
    body::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
      background-size: 40px 40px;
      opacity: 0.5;
    }
    .frame {
      position: absolute;
      inset: 28px;
      border: 1px solid rgba(255,255,255,0.18);
      padding: 42px 48px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 18px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #8A8F98;
    }
    .status {
      color: #FF3B30;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 999px;
      background: #FF3B30;
    }
    .title {
      font-size: 42px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #8A8F98;
      margin-bottom: 12px;
    }
    .days {
      font-size: 168px;
      line-height: 0.9;
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    .days span { color: #FF3B30; }
    .sub {
      margin-top: 18px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 22px;
      color: #F5A623;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .footer {
      font-family: 'JetBrains Mono', monospace;
      font-size: 18px;
      color: #8A8F98;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
  </style>
</head>
<body>
  <div class="frame">
    <div class="top">
      <div>MISSION // GROK 4.8</div>
      <div class="status"><span class="dot"></span>LANDED AS GROK 5</div>
    </div>
    <div>
      <div class="title">GROK 4.8 NEVER LAUNCHED</div>
      <div class="days"><span>T+</span> ${days}D</div>
      <div class="sub">LANDED AS GROK 5 LIMITED BETA · 1K → 10K USERS · +46 DAYS</div>
    </div>
    <div class="footer">1CHOOO.GITHUB.IO/GROK-4.8 · UNOFFICIAL RECEIPT ARCHIVE</div>
  </div>
</body>
</html>`

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
})
await page.setContent(html, { waitUntil: 'networkidle' })
await mkdir(path.dirname(outPath), { recursive: true })
await page.screenshot({ path: outPath, type: 'png' })
await browser.close()
console.log(`Wrote ${outPath} (T+ ${days}D)`)
