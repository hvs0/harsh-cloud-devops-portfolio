// Captures full-page screenshots of the live site at three widths and reports
// horizontal overflow. Usage: node scripts/capture-screenshots.mjs [url]
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const outDir = join(here, '..', 'docs', 'screenshots')
const url = process.argv[2] ?? 'https://d2djn9rm8pmdu5.cloudfront.net/'
const widths = [
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1280', width: 1280, height: 800 },
]

mkdirSync(outDir, { recursive: true })
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined })
let failed = false
try {
  for (const v of widths) {
    const page = await browser.newPage({ viewport: { width: v.width, height: v.height }, deviceScaleFactor: 1 })
    await page.goto(url, { waitUntil: 'networkidle' })
    await page.waitForSelector('article[id^="project-"]')
    const metrics = await page.evaluate(() => {
      const doc = document.documentElement
      const offenders = [...document.querySelectorAll('body *')]
        .filter((el) => el.getBoundingClientRect().right > doc.clientWidth + 0.5)
        .slice(0, 5)
        .map((el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + ' ' + Math.round(el.getBoundingClientRect().right))
      return { viewport: doc.clientWidth, scrollWidth: doc.scrollWidth, offenders }
    })
    const overflow = metrics.scrollWidth > metrics.viewport
    if (overflow) failed = true
    const file = join(outDir, `${v.name}.png`)
    await page.screenshot({ path: file, fullPage: true })
    console.log(JSON.stringify({ width: v.width, ...metrics, horizontalOverflow: overflow, file }))
    await page.close()
  }
} finally {
  await browser.close()
}
if (failed) {
  console.error('Horizontal overflow detected')
  process.exit(1)
}
