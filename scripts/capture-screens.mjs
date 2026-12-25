import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = process.env.SHOT_DIR || '/opt/cursor/artifacts'
const base = process.env.SHOT_BASE || 'http://127.0.0.1:4173/grok-4.8/'

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch()

async function shoot(name, width, height, scrollY = 0) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 2,
  })
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2200)
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto'
  })
  if (scrollY === 'bottom') {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  } else if (scrollY === 'timeline') {
    await page.locator('#mission-log').evaluate((el) => {
      const y = el.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo(0, y)
    })
  } else {
    await page.evaluate((y) => window.scrollTo(0, y), scrollY)
  }
  await page.waitForTimeout(500)
  const file = path.join(outDir, name)
  await page.screenshot({ path: file, fullPage: false })
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }))
  console.log('wrote', file, overflow)
  await page.close()
}

await shoot('mobile-hero.png', 390, 844)
await shoot('mobile-timeline.png', 390, 844, 'timeline')
await shoot('mobile-snow.png', 390, 844, 'bottom')
await shoot('desktop-hero.png', 1440, 900)
await browser.close()
