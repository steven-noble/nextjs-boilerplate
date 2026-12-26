import { defineConfig, devices } from '@playwright/test'

// Not 3000, so the tests can run while the development server is open
const port = 3100
const baseURL = `http://localhost:${port}`

export default defineConfig({
    testDir: './e2e',
    fullyParallel: true,
    // Fail in CI if a test.only was left in by mistake
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI
        ? [['github'], ['html', { open: 'never' }]]
        : 'list',
    use: {
        baseURL,
        // Recorded when a failed test is retried; open it from the HTML report
        trace: 'on-first-retry',
    },
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
        // Add these if the project needs them, then run `npx playwright install`
        // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
        // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
        // { name: 'mobile', use: { ...devices['iPhone 15'] } },
    ],
    // Always tests a fresh production build
    webServer: {
        command: `npm run build && npm run start -- -p ${port}`,
        url: baseURL,
        env: { SITE_URL: baseURL },
        timeout: 180_000,
    },
})
