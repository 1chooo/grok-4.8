import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = '/opt/cursor/artifacts'
const base = 'http://127.0.0.1:4173/grok-4.8/'

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch()

async function shoot(name, width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
  })
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  const file = path.join(outDir, name)
  await page.screenshot({ path: file, fullPage: false })
  console.log('wrote', file)
  await page.close()
}

await shoot('desktop-hero.png', 1440, 900)
await shoot('mobile-hero.png', 390, 844)

const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
})
await page.goto(base, { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.screenshot({
  path: path.join(outDir, 'desktop-full.png'),
  fullPage: true,
})
console.log('wrote desktop-full.png')
await page.close()
await browser.close()
