import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://localhost:4173/Web_Portfolio/';

export default defineConfig({
    testDir: './tests/e2e',
    timeout: 30000,
    expect: {
        timeout: 5000,
    },
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 2 : 0,
    workers: 1,
    reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
    use: {
        baseURL,
        actionTimeout: 10000,
        navigationTimeout: 20000,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        testIdAttribute: 'data-testid',
    },
    projects: [
        {
            name: 'desktop',
            grepInvert: /@mobile/,
            use: {
                ...devices['Desktop Chrome'],
                viewport: { width: 1920, height: 1080 },
            },
        },
        {
            name: 'mobile',
            grep: /@mobile/,
            use: { ...devices['Pixel 5'] },
        },
    ],
    webServer: {
        command: 'pnpm exec vite preview --port 4173 --strictPort',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 120000,
    },
});
