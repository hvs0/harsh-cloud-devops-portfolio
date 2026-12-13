import { expect, test } from '@playwright/test'

// One end-to-end test: load the live site, check the sections, check every
// external link returns HTTP 200, and check the page logs no console errors.
test('live site loads, shows all sections, external links return 200, no console errors', async ({ page, request, baseURL }) => {
  const consoleErrors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => consoleErrors.push(`pageerror: ${err.message}`))

  const response = await page.goto(baseURL ?? '/', { waitUntil: 'networkidle' })
  expect(response?.status(), 'root document status').toBe(200)

  // The SPA fallback must also serve a deep route with HTTP 200.
  const deep = await request.get(new URL('projects/deep-link-check', baseURL ?? 'https://d2djn9rm8pmdu5.cloudfront.net/').toString())
  expect(deep.status(), 'deep route status').toBe(200)

  // Four main sections plus the four project pages.
  for (const id of ['projects', 'architecture', 'project-pages', 'proof']) {
    await expect(page.locator(`section#${id}`), `section #${id}`).toBeVisible()
  }
  for (const id of ['project-gitops', 'project-aws', 'project-sre', 'project-devsecops']) {
    await expect(page.locator(`article#${id}`), `project page #${id}`).toBeVisible()
  }
  await expect(page.locator('article[id^="project-"]')).toHaveCount(4)

  // Every external link on the page must return HTTP 200.
  const hrefs = await page.$$eval('a[href^="http"]', (links) =>
    [...new Set(links.map((a) => (a as HTMLAnchorElement).href))],
  )
  expect(hrefs.length, 'external links found').toBeGreaterThan(0)
  const failures: string[] = []
  for (const href of hrefs) {
    const res = await request.get(href, { timeout: 60_000 })
    if (res.status() !== 200) failures.push(`${res.status()} ${href}`)
  }
  expect(failures, 'external links not returning 200').toEqual([])

  expect(consoleErrors, 'console errors').toEqual([])
})
