import { mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { defineConfig, devices } from '@playwright/test'

const address = 'http://127.0.0.1:4632'
const pageTests = /pages\.spec\.ts/
const onGitHub = Boolean(process.env['CI'])

// macOS 27 blocks the folder that the everyday Firefox keeps its data in, and test
// versions older than 158 then hang at start. Give the test Firefox its own folder.
// Can go from Playwright 1.65 on: https://github.com/microsoft/playwright/issues/42768
const firefoxHome = join(tmpdir(), 'portfolio-test-firefox')
if (!onGitHub) mkdirSync(firefoxHome, { recursive: true })

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: onGitHub,
  reporter: 'list',
  use: { baseURL: address },
  projects: [
    // Size limits and the mock text guard need only one browser.
    { name: 'limits', testIgnore: pageTests, use: devices['Desktop Chrome'] },
    { name: 'chrome', testMatch: pageTests, use: devices['Desktop Chrome'] },
    ...(onGitHub
      ? []
      : [
          {
            name: 'firefox',
            testMatch: pageTests,
            use: {
              ...devices['Desktop Firefox'],
              launchOptions: { env: { ...process.env, CFFIXED_USER_HOME: firefoxHome } },
            },
          },
          { name: 'webkit', testMatch: pageTests, use: devices['Desktop Safari'] },
        ]),
  ],
  // Tests the built site in dist/, so run `npm run build` first.
  webServer: {
    command: `npx vite preview --host 127.0.0.1 --port ${new URL(address).port} --strictPort`,
    url: address,
    reuseExistingServer: false,
  },
})
