import { defineConfig, devices } from '@playwright/test'

// The end-to-end test runs against the live CloudFront URL by default.
// Override with SITE_URL to test another deployment.
const siteUrl = process.env.SITE_URL ?? 'https://d2djn9rm8pmdu5.cloudfront.net/'

export default defineConfig({
  testDir: 'e2e',
  timeout: 180_000,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: siteUrl,
    trace: 'off',
    ...(process.env.PW_EXECUTABLE_PATH ? { launchOptions: { executablePath: process.env.PW_EXECUTABLE_PATH } } : {}),
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
